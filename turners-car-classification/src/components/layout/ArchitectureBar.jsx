import { ARCH_STEPS } from "../../utils/constants";

export default function ArchitectureBar() {
  return (
    <div className="vi-arch-bar" aria-label="System architecture">
      {ARCH_STEPS.map((step, i) => (
        <span key={step.label} style={{ display: "flex", alignItems: "center" }}>
          <span className="vi-arch-item">
            <span className="vi-arch-dot" style={{ background: step.color }} />
            {step.label}
          </span>
          {i < ARCH_STEPS.length - 1 && (
            <span className="vi-arch-arrow"> → </span>
          )}
        </span>
      ))}
    </div>
  );
}