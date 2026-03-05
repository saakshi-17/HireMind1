import { useState } from "react";
import axios from "axios";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "";

function App() {
  const [step, setStep] = useState("form");
  const [generatedResume, setGeneratedResume] = useState(null);
  const [error, setError] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleFormSubmit = async (formData) => {
    setError(null);
    setStep("loading");

    try {
      const response = await axios.post(
        `${API_BASE}/api/resume/generate`,
        formData,
        { timeout: 90000 }
      );

      setGeneratedResume(response.data.resume);
      setStep("result");

    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Failed to generate resume. Please try again.";
      setError(msg);
      setStep("form");
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    setError(null);

    try {
      const response = await axios.post(
        `${API_BASE}/api/resume/download`,
        { resume: generatedResume },
        { responseType: "blob", timeout: 60000 }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      const filename = `${generatedResume.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (err) {
      setError("Failed to generate PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  const stepStatus = (s) => {
    const order = ["form", "loading", "result"];
    const current = order.indexOf(step);
    const target = order.indexOf(s);
    if (current === target) return "active";
    if (current > target) return "done";
    return "";
  };

  return (
    <div className="app">

      {/* HEADER */}
      <div className="header">
        <h1>⚡ ResumeForge AI</h1>
        <p>Transform your experience into a professional resume — powered by AI</p>
      </div>

      {/* STEP INDICATORS */}
      <div className="steps">
        <div className={`step ${stepStatus("form")}`}>1 · Fill Your Info</div>
        <div className={`step ${stepStatus("loading")}`}>2 · AI Generates</div>
        <div className={`step ${stepStatus("result")}`}>3 · Download PDF</div>
      </div>

      {/* ERROR */}
      {error && <div className="error-msg">⚠️ {error}</div>}

      {/* FORM */}
      {step === "form" && (
        <ResumeForm onSubmit={handleFormSubmit} isLoading={false} />
      )}

      {/* LOADING */}
      {step === "loading" && (
        <div className="card">
          <div className="spinner-overlay">
            <div className="spinner"></div>
            <p className="spinner-text">🤖 AI is analyzing your experience and crafting your resume...</p>
            <p className="spinner-subtext">This usually takes 10–25 seconds</p>
          </div>
        </div>
      )}

      {/* RESULT */}
      {step === "result" && generatedResume && (
        <div>
          <div className="card">
            <div className="success-banner">✅ Your AI-crafted resume is ready!</div>

            <button
              className="btn btn-download"
              onClick={handleDownload}
              disabled={isDownloading}
            >
              {isDownloading ? "⏳ Generating PDF..." : "⬇️ Download PDF Resume"}
            </button>

            <button
              className="btn"
              onClick={() => { setStep("form"); setError(null); }}
              style={{
                background: "var(--surface-2)", color: "var(--text-muted)",
                marginTop: "0.75rem", width: "100%"
              }}
            >
              ← Edit & Regenerate
            </button>
          </div>

          <ResumePreview resume={generatedResume} />
        </div>
      )}

    </div>
  );
}

export default App;
