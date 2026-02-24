import ConfidenceMeter from "./ConfidenceMeter";
import ConfirmationPanel from "./ConfirmationPanel";

export default function PredictionResult({
  prediction,
  loading,
  onConfirm,
  onSubmitEdit,
}) {
  return (
    <div className="vi-prediction-result">
      <ConfidenceMeter type={prediction.type} confidence={prediction.confidence} />
      <ConfirmationPanel
        prediction={prediction}
        loading={loading}
        onConfirm={onConfirm}
        onSubmitEdit={onSubmitEdit}
      />
    </div>
  );
}       