export default function LowConfidenceWarning({ confidence, onReset }) {
  return (
    <div className="vi-low-confidence-box" aria-live="polite">
      <div className="vi-low-confidence-icon" aria-hidden="true">
        ⚠
      </div>
      <h3 className="vi-low-confidence-title">Image Not Clear Enough</h3>
      <p className="vi-low-confidence-score">
        Confidence: {(confidence * 100).toFixed(1)}%
      </p>
      <p className="vi-low-confidence-message">
        Our AI couldn't confidently identify the vehicle type from this image.
        Please try again with a clearer photo.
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