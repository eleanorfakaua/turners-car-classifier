import { useState, useRef, useCallback, useEffect } from "react";
import "./App.css";



const VEHICLE_TYPES = [
  "SUV", "Sedan", "Pickup", "Van",
  "Coupe", "Hatchback", "Convertible", "Motorcycle",
];

const confidenceColor = (score) => {
  if (score >= 0.85) return "#22c55e";
  if (score >= 0.6) return "#f59e0b";
  return "#ef4444";
};


function Spinner() {
  return <span className="vi-spinner" aria-label="Loading" />;
}

function CarIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <rect x="1" y="7" width="22" height="12" rx="2" />
      <path d="M5 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
      <circle cx="7" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="17" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}


function ThemeToggle() {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;

  const [theme, setTheme] = useState(prefersDark ? "dark" : "light");
  const [accent, setAccent] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-vi-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (accent) {
      document.documentElement.style.setProperty("--vi-accent", accent);
    } else {
      document.documentElement.style.removeProperty("--vi-accent");
    }
  }, [accent]);

  return (
    <div className="vi-theme-controls">
      <button
        type="button"
        className="vi-theme-btn"
        onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
      </button>

      <select
        className="vi-accent-select"
        value={accent}
        onChange={(e) => setAccent(e.target.value)}
        aria-label="Accent colour"
      >
        <option value="">Accent: Default</option>
        <option value="#2563eb">Blue</option>
        <option value="#7c3aed">Purple</option>
        <option value="#16a34a">Green</option>
        <option value="#f59e0b">Amber</option>
        <option value="#ef4444">Red</option>
        <option value="#06b6d4">Cyan</option>
      </select>
    </div>
  );
}

function AppHeader() {
  return (
    <header className="vi-header">
      <div className="vi-logo-row">
        <div className="vi-logo-icon">
          <CarIcon />
        </div>
        <div className="vi-logo-text-group">
          <span className="vi-logo-eyebrow">Turner's Insurance</span>
          <span className="vi-logo-text">Vehicle Identifier</span>
        </div>
        <span className="vi-badge">AI PROTOTYPE</span>
      </div>

      <p className="vi-subtitle">
        Upload or link a vehicle image — our AI instantly classifies the type to streamline your insurance quote.
      </p>

      <div className="vi-theme-controls-wrap">
        <ThemeToggle />
      </div>
    </header>
  );
}


function InputTabSwitcher({ inputMode, onSwitch }) {
  return (
    <div className="vi-tab-row" role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={inputMode === "file"}
        className={`vi-tab${inputMode === "file" ? " active" : ""}`}
        onClick={() => onSwitch("file")}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        Upload File
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={inputMode === "url"}
        className={`vi-tab${inputMode === "url" ? " active" : ""}`}
        onClick={() => onSwitch("url")}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
        Paste URL
      </button>
    </div>
  );
}


// FileDropZone

function FileDropZone({ preview, fileRef, onFile }) {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const dropped = e.dataTransfer?.files?.[0];
      if (dropped) onFile(dropped);
    },
    [onFile]
  );

  const openPicker = () => fileRef.current?.click();

  return (
    <>
      <div
        className={`vi-dropzone${dragOver ? " drag-over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={openPicker}
        role="button"
        tabIndex={0}
        aria-label="Click or drag to upload a vehicle image"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPicker();
          }
        }}
      >
        {preview ? (
          <img src={preview} alt="Vehicle preview" className="vi-preview-img" />
        ) : (
          <div className="vi-drop-content">
            <div className="vi-upload-icon" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="vi-drop-text">
              Drag & drop or <span className="vi-link">browse</span>
            </p>
            <p className="vi-drop-hint">JPG, PNG, WEBP — max 4MB</p>
          </div>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onFile(picked);
        }}
      />

      {preview && (
        <button type="button" className="vi-secondary-btn" onClick={openPicker}>
          Change Image
        </button>
      )}
    </>
  );
}


// CopyUrlButton

function CopyUrlButton({ url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* silently fail */
    }
  };

  return (
    <button
      type="button"
      className={`vi-copy-url-btn${copied ? " copied" : ""}`}
      onClick={handleCopy}
      aria-label="Copy image URL to clipboard"
    >
      {copied ? (
        <>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Copy Image URL
        </>
      )}
    </button>
  );
}


// UrlInputPanel

function UrlInputPanel({ preview, onUrlLoad }) {
  const [urlInput, setUrlInput] = useState("");
  const [urlError, setUrlError] = useState("");

  const handleSubmit = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setUrlError("Please enter a URL.");
      return;
    }
    try {
      new URL(trimmed);
    } catch {
      setUrlError("Invalid URL format.");
      return;
    }
    setUrlError("");
    onUrlLoad(trimmed);
  };

  return (
    <div>
      <div className="vi-url-row">
        <input
          className={`vi-url-input${urlError ? " error" : ""}`}
          type="text"
          placeholder="https://example.com/car.jpg"
          value={urlInput}
          onChange={(e) => {
            setUrlInput(e.target.value);
            setUrlError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          aria-label="Image URL"
        />
        <button type="button" className="vi-url-load-btn" onClick={handleSubmit}>
          Load
        </button>
      </div>

      {urlError && (
        <p className="vi-url-error-text" role="alert">
          {urlError}
        </p>
      )}

      {preview && (
        <div className="vi-url-preview-box">
          <img
            src={preview}
            alt="Vehicle from URL"
            className="vi-preview-img"
            onError={() => setUrlError("Could not load image from this URL.")}
          />
          <CopyUrlButton url={preview} />
        </div>
      )}

      <p className="vi-url-hint">Paste a direct image link (JPG, PNG, WEBP). Press Enter or click Load.</p>
    </div>
  );
}


// ClassifyButton

function ClassifyButton({ disabled, loading, onClick }) {
  return (
    <button type="button" className="vi-primary-btn" onClick={onClick} disabled={disabled}>
      {loading ? (
        <>
          <Spinner /> Analyzing…
        </>
      ) : (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          Classify Vehicle
        </>
      )}
    </button>
  );
}


// ImageInputCard

function ImageInputCard({ preview, loading, prediction, onFile, onUrlLoad, onClassify }) {
  const [inputMode, setInputMode] = useState("file");
  const fileRef = useRef(null);

  const isFilePreview = inputMode === "file" && preview;
  const isUrlPreview = inputMode === "url" && preview;

  return (
    <div className="vi-card">
      <h2 className="vi-card-title">
        <span className="vi-step">01</span> Upload Image
      </h2>

      <InputTabSwitcher inputMode={inputMode} onSwitch={setInputMode} />

      {inputMode === "file" && (
        <FileDropZone preview={isFilePreview ? preview : null} fileRef={fileRef} onFile={onFile} />
      )}

      {inputMode === "url" && <UrlInputPanel preview={isUrlPreview ? preview : null} onUrlLoad={onUrlLoad} />}

      <ClassifyButton disabled={!preview || loading} loading={loading && !prediction} onClick={onClassify} />
    </div>
  );
}


// LowConfidenceWarning

function LowConfidenceWarning({ confidence, onReset }) {
  return (
    <div className="vi-low-confidence-box" aria-live="polite">
      <div className="vi-low-confidence-icon" aria-hidden="true">
        ⚠
      </div>
      <h3 className="vi-low-confidence-title">Image Not Clear Enough</h3>
      <p className="vi-low-confidence-score">Confidence: {(confidence * 100).toFixed(1)}%</p>
      <p className="vi-low-confidence-message">
        Our AI couldn't confidently identify the vehicle type from this image. Please try again with a clearer photo.
      </p>
      <ul className="vi-low-confidence-tips">
        <li>
          📷 Show the <strong>full vehicle</strong> in the frame
        </li>
        <li>
          💡 Use <strong>good lighting</strong> — avoid dark or blurry shots
        </li>
        <li>
          📐 Shoot from the <strong>side or three-quarter angle</strong>
        </li>
        <li>
          📁 Keep the file <strong>under 4MB</strong>
        </li>
        <li>
          🚫 Avoid images with <strong>multiple vehicles</strong>
        </li>
      </ul>
      <button type="button" className="vi-secondary-btn" onClick={onReset}>
        Try Another Image
      </button>
    </div>
  );
}


// EmptyState

function EmptyState() {
  return (
    <div className="vi-empty-state">
      <div className="vi-empty-icon" aria-hidden="true">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>
      <p className="vi-empty-text">
        Upload an image and click <strong>Classify Vehicle</strong> to see the AI prediction here.
      </p>
    </div>
  );
}


// LoadingState

function LoadingState() {
  return (
    <div className="vi-loading-box" aria-live="polite">
      <div className="vi-pulse-ring" />
      <p className="vi-loading-text">Sending to Azure Custom Vision…</p>
      <p className="vi-loading-hint">Analyzing vehicle features</p>
    </div>
  );
}


// ConfidenceMeter

function ConfidenceMeter({ type, confidence }) {
  const color = confidenceColor(confidence);
  return (
    <div className="vi-result-box">
      <div className="vi-result-header">
        <span className="vi-result-label">PREDICTED TYPE</span>
        <span className="vi-conf-badge" style={{ background: color + "22", color }}>
          {(confidence * 100).toFixed(1)}% confidence
        </span>
      </div>
      <div className="vi-vehicle-type-large">{type}</div>
      <div className="vi-meter-track">
        <div className="vi-meter-fill" style={{ width: `${confidence * 100}%`, background: color }} />
      </div>
    </div>
  );
}


// ConfirmationPanel

function ConfirmationPanel({ prediction, loading, onConfirm, onSubmitEdit }) {
  const [editMode, setEditMode] = useState(false);
  const [selected, setSelected] = useState(prediction.type);

  return (
    <div>
      <p className="vi-confirm-label">Is this correct?</p>

      {!editMode ? (
        <div className="vi-btn-row">
          <button type="button" className="vi-confirm-btn" onClick={() => onConfirm(prediction.type)}>
            ✓ Confirm
          </button>
          <button type="button" className="vi-edit-btn" onClick={() => setEditMode(true)}>
            ✎ Edit
          </button>
        </div>
      ) : (
        <div>
          <select
            className="vi-select"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            aria-label="Select vehicle type"
          >
            {VEHICLE_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <div className="vi-btn-row">
            <button type="button" className="vi-confirm-btn" onClick={() => onSubmitEdit(selected)}>
              {loading ? (
                <>
                  <Spinner /> Saving…
                </>
              ) : (
                "✓ Save & Confirm"
              )}
            </button>
            <button
              type="button"
              className="vi-edit-btn"
              onClick={() => {
                setSelected(prediction.type);
                setEditMode(false);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


// PredictionResult

function PredictionResult({ prediction, loading, onConfirm, onSubmitEdit }) {
  return (
    <div className="vi-prediction-result">
      <ConfidenceMeter type={prediction.type} confidence={prediction.confidence} />
      <ConfirmationPanel prediction={prediction} loading={loading} onConfirm={onConfirm} onSubmitEdit={onSubmitEdit} />
    </div>
  );
}


// SuccessState

function SuccessState({ confirmedType, originalType, onReset }) {
  const wasCorrected = confirmedType !== originalType;
  return (
    <div className="vi-success-box" aria-live="polite">
      <div className="vi-success-icon" aria-hidden="true">
        ✓
      </div>
      <h3 className="vi-success-title">Confirmed!</h3>
      <p className="vi-success-type">{confirmedType}</p>
      <p className="vi-success-note">
        Vehicle type saved{wasCorrected ? " (manually corrected)" : ""}. Ready for premium calculation.
      </p>
      <button type="button" className="vi-secondary-btn" onClick={onReset}>
        Classify Another
      </button>
    </div>
  );
}


// ResultCard

function ResultCard({
  prediction,
  loading,
  submitted,
  confirmedType,
  lowConfidence,
  lowConfidenceScore,
  onConfirm,
  onSubmitEdit,
  onReset,
}) {
  return (
    <div className="vi-card">
      <h2 className="vi-card-title">
        <span className="vi-step">02</span> AI Result & Confirmation
      </h2>

      {!prediction && !loading && !lowConfidence && <EmptyState />}
      {loading && !prediction && <LoadingState />}

      {lowConfidence && !loading && <LowConfidenceWarning confidence={lowConfidenceScore ?? 0} onReset={onReset} />}

      {prediction && !submitted && (
        <PredictionResult prediction={prediction} loading={loading} onConfirm={onConfirm} onSubmitEdit={onSubmitEdit} />
      )}

      {submitted && <SuccessState confirmedType={confirmedType} originalType={prediction.type} onReset={onReset} />}
    </div>
  );
}



function MainGrid({ children }) {
  return <div className="vi-main-grid">{children}</div>;
}


const ARCH_STEPS = [
  { label: "React Frontend", color: "#3b82f6" },
  { label: "Node.js / Express API", color: "#8b5cf6" },
  { label: "Azure Custom Vision", color: "#06b6d4" },
  { label: "MySQL (Predictions)", color: "#22c55e" },
];

function ArchitectureBar() {
  return (
    <div className="vi-arch-bar" aria-label="System architecture">
      {ARCH_STEPS.map((step, i) => (
        <span key={step.label} style={{ display: "flex", alignItems: "center" }}>
          <span className="vi-arch-item">
            <span className="vi-arch-dot" style={{ background: step.color }} />
            {step.label}
          </span>
          {i < ARCH_STEPS.length - 1 && <span className="vi-arch-arrow"> → </span>}
        </span>
      ))}
    </div>
  );
}


// App — root component, all shared state lives here

export default function App() {
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [confirmedType, setConfirmedType] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [lowConfidence, setLowConfidence] = useState(false);
  const [lowConfidenceScore, setLowConfidenceScore] = useState(null);

  // ── helpers ---------------
  const resetResult = () => {
    setPrediction(null);
    setConfirmedType(null);
    setSubmitted(false);
    setLowConfidence(false);
    setLowConfidenceScore(null);
  };

  // ── handlers ───────────────
  const handleFile = (file) => {
    if (!file || !file.type?.startsWith("image/")) return;

    if (file.size > 4 * 1024 * 1024) {
      alert("Image must be under 4MB. Please choose a smaller or more compressed photo.");
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    resetResult();
  };

  const handleUrlLoad = (url) => {
    setImageFile(null);
    setPreview(url);
    resetResult();
  };

  const handleClassify = async () => {
    if (!preview) return;
    setLoading(true);
    resetResult();

    try {
      let data;

      // imageFile is set when user picks a file, null when they paste a URL
      if (imageFile) {
        // ── FILE UPLOAD ──────
        const formData = new FormData();
        formData.append("image", imageFile);

        const response = await fetch("/api/predict", {
          method: "POST",
          body: formData,
        });

        data = await response.json();
      } else {
        // ── URL INPUT ────────
        const response = await fetch("/api/predict-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: preview }),
        });

        data = await response.json();
      }

      // ── Low confidence ─────
      if (data.lowConfidence) {
        setLowConfidence(true);
        setLowConfidenceScore(data.confidence);
        setLoading(false);
        return;
      }

      // ── API error ──────────
      if (data.error) {
        alert(data.error);
        setLoading(false);
        return;
      }

      // ── Success ────────────
      setPrediction({ type: data.predictedType, confidence: data.confidence });
      setLoading(false);
    } catch (err) {
      console.error("Classification failed:", err);
      alert("Something went wrong. Please check your connection and try again.");
      setLoading(false);
    }
  };

  const saveConfirmation = async (type) => {
    setLoading(true);
    try {
      await fetch("/api/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          predictedType: prediction?.type,
          confirmedType: type,
          confidence: prediction?.confidence,
        }),
      });
    } catch (err) {
      console.error("Failed to save confirmation:", err);
      // Non-blocking — still show success even if DB save fails
    }
    setLoading(false);
    setSubmitted(true);
  };

  const handleConfirm = (type) => {
    setConfirmedType(type);
    saveConfirmation(type);
  };

  const handleSubmitEdit = (type) => {
    setConfirmedType(type);
    saveConfirmation(type);
  };

  const handleReset = () => {
    setPreview(null);
    setImageFile(null);
    resetResult();
  };

  // ── render ─────────────────
  return (
    <div className="vi-root">
      <div className="vi-grid-bg" aria-hidden="true" />
      <div className="vi-container">
        <AppHeader />

        <MainGrid>
          <ImageInputCard
            preview={preview}
            loading={loading}
            prediction={prediction}
            onFile={handleFile}
            onUrlLoad={handleUrlLoad}
            onClassify={handleClassify}
          />

          <ResultCard
            prediction={prediction}
            loading={loading}
            submitted={submitted}
            confirmedType={confirmedType}
            lowConfidence={lowConfidence}
            lowConfidenceScore={lowConfidenceScore}
            onConfirm={handleConfirm}
            onSubmitEdit={handleSubmitEdit}
            onReset={handleReset}
          />
        </MainGrid>

        <ArchitectureBar />
      </div>
    </div>
  );
}