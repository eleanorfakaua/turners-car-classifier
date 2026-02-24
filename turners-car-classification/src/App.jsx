
import { useState } from "react";
import "./App.css";

import AppHeader from "./components/header/AppHeader";
import MainGrid from "./components/layout/MainGrid";
import ArchitectureBar from "./components/layout/ArchitectureBar";
import ImageInputCard from "./components/input/ImageInputCard";
import ResultCard from "./components/result/ResultCard";

export default function App() {
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);

  const [confirmedType, setConfirmedType] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [lowConfidence, setLowConfidence] = useState(false);
  const [lowConfidenceScore, setLowConfidenceScore] = useState(null);

  // ── helpers
  const resetResult = () => {
    setPrediction(null);
    setConfirmedType(null);
    setSubmitted(false);
    setLowConfidence(false);
    setLowConfidenceScore(null);
  };

  // ── handlers
  const handleFile = (file) => {
    if (!file || !file.type?.startsWith("image/")) return;

    if (file.size > 4 * 1024 * 1024) {
      alert("Image must be under 4MB. Please choose a smaller or more compressed photo.");
      return;
    }

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    resetResult();
  };

  const handleUrlLoad = (url) => {
    setImageFile(null);
    setPreview(url);
    resetResult();
  };

  const handleClassify = async () => {
    if (!preview) return;

    setLoading(true);
    resetResult();

    try {
      let data;

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const response = await fetch("/api/predict", {
          method: "POST",
          body: formData,
        });

        data = await response.json();
      } else {
        const response = await fetch("/api/predict-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: preview }),
        });

        data = await response.json();
      }

      if (data.lowConfidence) {
        setLowConfidence(true);
        setLowConfidenceScore(data.confidence);
        setLoading(false);
        return;
      }

      if (data.error) {
        alert(data.error);
        setLoading(false);
        return;
      }

      setPrediction({ type: data.predictedType, confidence: data.confidence });
      setLoading(false);
    } catch (err) {
      console.error("Classification failed:", err);
      alert("Something went wrong. Please check your connection and try again.");
      setLoading(false);
    }
  };

  const saveConfirmation = async (type) => {
    setLoading(true);
    try {
      await fetch("/api/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          predictedType: prediction?.type,
          confirmedType: type,
          confidence: prediction?.confidence,
        }),
      });
    } catch (err) {
      console.error("Failed to save confirmation:", err);
      // Non-blocking — still show success even if DB save fails
    }
    setLoading(false);
    setSubmitted(true);
  };

  const handleConfirm = (type) => {
    setConfirmedType(type);
    saveConfirmation(type);
  };

  const handleSubmitEdit = (type) => {
    setConfirmedType(type);
    saveConfirmation(type);
  };

  const handleReset = () => {
    setPreview(null);
    setImageFile(null);
    resetResult();
  };

  return (
    <div className="vi-root">
      <div className="vi-grid-bg" aria-hidden="true" />
      <div className="vi-container">
        <AppHeader />

        <MainGrid>
          <ImageInputCard
            preview={preview}
            loading={loading}
            prediction={prediction}
            onFile={handleFile}
            onUrlLoad={handleUrlLoad}
            onClassify={handleClassify}
          />

          <ResultCard
            prediction={prediction}
            loading={loading}
            submitted={submitted}
            confirmedType={confirmedType}
            lowConfidence={lowConfidence}
            lowConfidenceScore={lowConfidenceScore}
            onConfirm={handleConfirm}
            onSubmitEdit={handleSubmitEdit}
            onReset={handleReset}
          />
        </MainGrid>

        <ArchitectureBar />
      </div>
    </div>
  );
}