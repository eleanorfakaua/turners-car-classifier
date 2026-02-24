export default function SuccessState({ confirmedType, originalType, onReset }) {
  const wasCorrected = confirmedType !== originalType;

  return (
    <div className="vi-success-box" aria-live="polite">
      <div className="vi-success-icon" aria-hidden="true">
        ✓
      </div>
      <h3 className="vi-success-title">Confirmed!</h3>
      <p className="vi-success-type">{confirmedType}</p>
      <p className="vi-success-note">
        Vehicle type saved{wasCorrected ? " (manually corrected)" : ""}. Ready for
        premium calculation.
      </p>
      <button type="button" className="vi-secondary-btn" onClick={onReset}>
        Classify Another
      </button>
    </div>
  );
}