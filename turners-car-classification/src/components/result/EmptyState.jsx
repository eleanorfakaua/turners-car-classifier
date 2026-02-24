export default function EmptyState() {
  return (
    <div className="vi-empty-state">
      <div className="vi-empty-icon" aria-hidden="true">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>
      <p className="vi-empty-text">
        Upload an image and click <strong>Classify Vehicle</strong> to see the AI
        prediction here.
      </p>
    </div>
  );
}