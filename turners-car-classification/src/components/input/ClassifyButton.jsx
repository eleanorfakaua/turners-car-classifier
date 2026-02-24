import Spinner from "../ui/Spinner";

export default function ClassifyButton({ disabled, loading, onClick }) {
  return (
    <button
      type="button"
      className="vi-primary-btn"
      onClick={onClick}
      disabled={disabled}
    >
      {loading ? (
        <>
          <Spinner /> Analyzing…
        </>
      ) : (
        <>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          Classify Vehicle
        </>
      )}
    </button>
  );
}