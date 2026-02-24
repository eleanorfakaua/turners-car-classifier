import CarIcon from "./CarIcon";
import ThemeToggle from "./ThemeToggle";

export default function AppHeader() {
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
        Upload or link a vehicle image — our AI instantly classifies the type to
        streamline your insurance quote.
      </p>

      <div className="vi-theme-controls-wrap">
        <ThemeToggle />
      </div>
    </header>
  );
}