import EmptyState from "./EmptyState";
import LoadingState from "./LoadingState";
import LowConfidenceWarning from "./LowConfidenceWarning";
import PredictionResult from "./PredictionResult";
import SuccessState from "./SuccessState";

export default function ResultCard({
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

      {lowConfidence && !loading && (
        <LowConfidenceWarning
          confidence={lowConfidenceScore ?? 0}
          onReset={onReset}
        />
      )}

      {prediction && !submitted && (
        <PredictionResult
          prediction={prediction}
          loading={loading}
          onConfirm={onConfirm}
          onSubmitEdit={onSubmitEdit}
        />
      )}

      {submitted && (
        <SuccessState
          confirmedType={confirmedType}
          originalType={prediction.type}
          onReset={onReset}
        />
      )}
    </div>
  );
}