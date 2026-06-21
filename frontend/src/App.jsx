import React, { useState } from "react";
import UploadForm from "./components/UploadForm";
import ResultDashboard from "./components/ResultDashboard";
import HistoryView from "./components/HistoryView";

export default function App() {
  const [tab, setTab] = useState("analyze");
  const [result, setResult] = useState(null);

  const handleReset = () => {
    setResult(null);
    setTab("analyze");
  };

  return (
    <div className="app">
      <div className="header">
        <h1>
          🧠 Smart Resume Analyzer <span className="badge">ATS</span>
        </h1>
        <div className="nav-tabs">
          <button
            className={tab === "analyze" ? "active" : ""}
            onClick={() => { setTab("analyze"); setResult(null); }}
          >
            Analyze
          </button>
          <button
            className={tab === "history" ? "active" : ""}
            onClick={() => setTab("history")}
          >
            History
          </button>
        </div>
      </div>

      <div className="container">
        {tab === "analyze" && !result && <UploadForm onResult={setResult} />}
        {tab === "analyze" && result && (
          <ResultDashboard result={result} onReset={handleReset} />
        )}
        {tab === "history" && !result && (
          <HistoryView onSelect={(r) => { setResult(r); }} />
        )}
        {tab === "history" && result && (
          <ResultDashboard result={result} onReset={() => setResult(null)} />
        )}
      </div>

      <div className="footer">
        Built by Aditya Maurya · Smart Resume Analyzer & ATS · MERN + NLP
      </div>
    </div>
  );
}
