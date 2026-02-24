export default function LoadingState() {
  return (
    <div className="vi-loading-box" aria-live="polite">
      <div className="vi-pulse-ring" />
      <p className="vi-loading-text">Sending to Azure Custom Vision…</p>
      <p className="vi-loading-hint">Analyzing vehicle features</p>
    </div>
  );
}