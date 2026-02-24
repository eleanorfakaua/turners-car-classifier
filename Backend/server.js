import express from "express";
import multer from "multer";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

/**
 * ✅ CORS: makes your API work even if frontend runs on a different port
 * If you are using Vite proxy (/api -> localhost:3000), CORS won't matter much,
 * but leaving this on is safe for dev.
 */
app.use(
  cors({
    origin: true, // reflect request origin
    credentials: true,
  })
);

// JSON for /predict-url and /confirm
app.use(express.json({ limit: "5mb" }));

const {
  AZURE_PREDICTION_ENDPOINT,
  AZURE_PREDICTION_KEY,
  MYSQL_HOST,
  MYSQL_USER,
  MYSQL_PASSWORD,
  MYSQL_DATABASE,
  PORT,
} = process.env;

if (!AZURE_PREDICTION_ENDPOINT || !AZURE_PREDICTION_KEY) {
  console.warn(
    "⚠ Missing Azure env vars (AZURE_PREDICTION_ENDPOINT / AZURE_PREDICTION_KEY). Predictions will fail until these are set."
  );
}

let pool = null;
async function initDb() {
  // ✅ If DB env vars are missing, don't crash—just run without DB saving
  if (!MYSQL_HOST || !MYSQL_USER || !MYSQL_DATABASE) {
    console.warn("⚠ MySQL env vars missing. /api/confirm will return saved:false.");
    return;
  }

  pool = await mysql.createPool({
    host: MYSQL_HOST,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
    database: MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
  });

  console.log("✅ MySQL pool initialised");
}

initDb().catch((e) => console.error("DB init failed:", e));


// Helpers

function topPrediction(predictions = []) {
  if (!Array.isArray(predictions) || predictions.length === 0) return null;
  return predictions.reduce(
    (best, p) => (p.probability > best.probability ? p : best),
    predictions[0]
  );
}

async function callAzureWithBuffer(imageBuffer) {
  if (!AZURE_PREDICTION_ENDPOINT || !AZURE_PREDICTION_KEY) {
    throw new Error("Azure config missing. Check AZURE_PREDICTION_ENDPOINT and AZURE_PREDICTION_KEY.");
  }

  const res = await fetch(AZURE_PREDICTION_ENDPOINT, {
    method: "POST",
    headers: {
      "Prediction-Key": AZURE_PREDICTION_KEY,
      "Content-Type": "application/octet-stream",
    },
    body: imageBuffer,
  });

  const text = await res.text();

  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`Azure returned non-JSON (${res.status}): ${text.slice(0, 200)}`);
  }

  if (!res.ok) {
    const msg = json?.message || json?.error?.message || "Azure prediction failed";
    throw new Error(`${msg} (status ${res.status})`);
  }

  return json;
}

async function downloadImageToBuffer(url) {
  // ✅ basic URL validation
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("Invalid URL format.");
  }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("URL must start with http:// or https://");
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not fetch image. HTTP ${res.status}`);

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) {
    throw new Error(`URL is not an image (content-type: ${contentType})`);
  }

  const arrayBuffer = await res.arrayBuffer();

  // ✅ small safety: prevent huge downloads
  const maxBytes = 6 * 1024 * 1024; // 6MB
  if (arrayBuffer.byteLength > maxBytes) {
    throw new Error("Image from URL is too large. Please use an image under ~6MB.");
  }

  return Buffer.from(arrayBuffer);
}


// Routes


// ✅ Quick health check 
app.get("/api/health", (req, res) => {
  res.json({ ok: true, db: !!pool, time: new Date().toISOString() });
});

// FILE upload route
app.post("/api/predict", upload.single("image"), async (req, res) => {
  try {
    if (!req.file?.buffer) return res.status(400).json({ error: "No image uploaded." });

    const azure = await callAzureWithBuffer(req.file.buffer);
    const best = topPrediction(azure?.predictions);

    if (!best) return res.status(200).json({ error: "No predictions returned." });

    const confidence = best.probability;
    const predictedType = best.tagName;

    // Low-confidence logic
    if (confidence < 0.6) {
      return res.json({ lowConfidence: true, confidence });
    }

    return res.json({ predictedType, confidence });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || "Prediction failed" });
  }
});

// URL route
app.post("/api/predict-url", async (req, res) => {
  try {
    const { imageUrl } = req.body || {};
    if (!imageUrl) return res.status(400).json({ error: "Missing imageUrl." });

    const buffer = await downloadImageToBuffer(imageUrl);
    const azure = await callAzureWithBuffer(buffer);
    const best = topPrediction(azure?.predictions);

    if (!best) return res.status(200).json({ error: "No predictions returned." });

    const confidence = best.probability;
    const predictedType = best.tagName;

    if (confidence < 0.6) {
      return res.json({ lowConfidence: true, confidence });
    }

    return res.json({ predictedType, confidence });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || "Prediction failed" });
  }
});

// Save confirmation
app.post("/api/confirm", async (req, res) => {
  try {
    const { predictedType, confirmedType, confidence } = req.body || {};
    if (!confirmedType) return res.status(400).json({ error: "Missing confirmedType." });

    // If DB isn't configured, don't hard-fail
    if (!pool) return res.json({ ok: true, saved: false });

    await pool.execute(
      `INSERT INTO predictions (predicted_type, confirmed_type, confidence)
       VALUES (?, ?, ?)`,
      [predictedType || null, confirmedType, confidence ?? null]
    );

    return res.json({ ok: true, saved: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || "Save failed" });
  }
});

app.listen(PORT, () => console.log(`✅ API running on http://localhost:${PORT}`));