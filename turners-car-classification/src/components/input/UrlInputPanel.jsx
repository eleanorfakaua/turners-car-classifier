import { useState } from "react";
import CopyUrlButton from "./CopyUrlButton";

export default function UrlInputPanel({ preview, onUrlLoad }) {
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

      <p className="vi-url-hint">
        Paste a direct image link (JPG, PNG, WEBP). Press Enter or click Load.
      </p>
    </div>
  );
}
