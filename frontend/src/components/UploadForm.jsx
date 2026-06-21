import React, { useState, useRef } from "react";
import { analyzeResume } from "../api";

export default function UploadForm({ onResult }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    const allowed = [".pdf", ".docx", ".txt"];
    const ext = "." + f.name.split(".").pop().toLowerCase();
    if (!allowed.includes(ext)) {
      setError("Only PDF, DOCX, and TXT files are supported.");
      return;
    }
    setError("");
    setFile(f);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Please upload a resume file.");
    if (jobDescription.trim().length < 10)
      return setError("Please paste a job description (min 10 characters).");

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jobDescription);
    formData.append("candidateName", candidateName);

    try {
      const res = await analyzeResume(formData);
      onResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="card loading-state">
        <div className="spinner"></div>
        <p>Analyzing resume against job description...</p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="grid-2">
        <div>
          <label>Candidate Name (optional)</label>
          <input
            type="text"
            placeholder="e.g. Aditya Maurya"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
          />

          <label>Resume File (PDF, DOCX, or TXT)</label>
          <div
            className={`dropzone ${dragOver ? "dragover" : ""}`}
            onClick={() => inputRef.current.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleFile(e.dataTransfer.files[0]);
            }}
          >
            <p>📄 Click to browse or drag & drop your resume here</p>
            {file && <p className="filename">{file.name}</p>}
            <input
              type="file"
              ref={inputRef}
              accept=".pdf,.docx,.txt"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        </div>

        <div>
          <label>Job Description</label>
          <textarea
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      <button className="btn-primary" type="submit" disabled={loading}>
        Analyze Resume
      </button>
    </form>
  );
}
