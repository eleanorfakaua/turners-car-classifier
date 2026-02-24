import { useRef, useState } from "react";
import InputTabSwitcher from "./InputTabSwitcher";
import FileDropZone from "./FileDropZone";
import UrlInputPanel from "./UrlInputPanel";
import ClassifyButton from "./ClassifyButton";

export default function ImageInputCard({
  preview,
  loading,
  prediction,
  onFile,
  onUrlLoad,
  onClassify,
}) {
  const [inputMode, setInputMode] = useState("file");
  const fileRef = useRef(null);

  const isFilePreview = inputMode === "file" && preview;
  const isUrlPreview = inputMode === "url" && preview;

  return (
    <div className="vi-card">
      <h2 className="vi-card-title">
        <span className="vi-step">01</span> Upload Image
      </h2>

      <InputTabSwitcher inputMode={inputMode} onSwitch={setInputMode} />

      {inputMode === "file" && (
        <FileDropZone
          preview={isFilePreview ? preview : null}
          fileRef={fileRef}
          onFile={onFile}
        />
      )}

      {inputMode === "url" && (
        <UrlInputPanel
          preview={isUrlPreview ? preview : null}
          onUrlLoad={onUrlLoad}
        />
      )}

      <ClassifyButton
        disabled={!preview || loading}
        loading={loading && !prediction}
        onClick={onClassify}
      />
    </div>
  );
}