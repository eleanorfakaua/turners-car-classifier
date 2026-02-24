import { useCallback, useState } from "react";

export default function FileDropZone({ preview, fileRef, onFile }) {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const dropped = e.dataTransfer?.files?.[0];
      if (dropped) onFile(dropped);
    },
    [onFile]
  );

  const openPicker = () => fileRef.current?.click();

  return (
    <>
      <div
        className={`vi-dropzone${dragOver ? " drag-over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={openPicker}
        role="button"
        tabIndex={0}
        aria-label="Click or drag to upload a vehicle image"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPicker();
          }
        }}
      >
        {preview ? (
          <img src={preview} alt="Vehicle preview" className="vi-preview-img" />
        ) : (
          <div className="vi-drop-content">
            <div className="vi-upload-icon" aria-hidden="true">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="vi-drop-text">
              Drag & drop or <span className="vi-link">browse</span>
            </p>
            <p className="vi-drop-hint">JPG, PNG, WEBP — max 4MB</p>
          </div>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onFile(picked);
        }}
      />

      {preview && (
        <button type="button" className="vi-secondary-btn" onClick={openPicker}>
          Change Image
        </button>
      )}
    </>
  );
}