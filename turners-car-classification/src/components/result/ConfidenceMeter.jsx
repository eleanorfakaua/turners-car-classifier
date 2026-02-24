import { confidenceColor } from "../../utils/confidenceColor";

export default function ConfidenceMeter({ type, confidence }) {
  const color = confidenceColor(confidence);

  return (
    <div className="vi-result-box">
      <div className="vi-result-header">
        <span className="vi-result-label">PREDICTED TYPE</span>
        <span
          className="vi-conf-badge"
          style={{ background: color + "22", color }}
        >
          {(confidence * 100).toFixed(1)}% confidence
        </span>
      </div>

      <div className="vi-vehicle-type-large">{type}</div>

      <div className="vi-meter-track">
        <div
          className="vi-meter-fill"
          style={{ width: `${confidence * 100}%`, background: color }}
        />
      </div>
    </div>
  );
}