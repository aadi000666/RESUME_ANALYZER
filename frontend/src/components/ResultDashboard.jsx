import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import ScoreGauge from "./ScoreGauge";

function verdict(score) {
  if (score >= 75) return { text: "Strong Match", color: "#22d3a8" };
  if (score >= 50) return { text: "Moderate Match", color: "#fbbf24" };
  return { text: "Needs Improvement", color: "#f87171" };
}

export default function ResultDashboard({ result, onReset }) {
  const v = verdict(result.atsScore);

  const barData = [
    { name: "Keyword Match", value: result.keywordScore },
    { name: "Section Score", value: result.sectionScore },
    { name: "Format Score", value: result.formatScore },
  ];

  return (
    <div className="card">
      <div className="score-hero">
        <ScoreGauge score={result.atsScore} />
        <div className="score-text">
          <h2 style={{ color: v.color }}>{v.text}</h2>
          <p>
            <strong>{result.candidateName !== "Unknown" ? result.candidateName : "Candidate"}</strong>'s resume
            ({result.fileName}) scored <strong>{result.atsScore}/100</strong> against the provided job description.
          </p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="value" style={{ color: "#6366f1" }}>{result.keywordScore}%</div>
          <div className="label">Keyword Match</div>
        </div>
        <div className="metric-card">
          <div className="value" style={{ color: "#22d3a8" }}>{result.sectionScore}%</div>
          <div className="label">Section Completeness</div>
        </div>
        <div className="metric-card">
          <div className="value" style={{ color: "#fbbf24" }}>{result.formatScore}%</div>
          <div className="label">Format Health</div>
        </div>
      </div>

      <div className="section-title">📊 Score Breakdown</div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={barData} layout="vertical" margin={{ left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2e3d" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} stroke="#9398a8" fontSize={12} />
          <YAxis dataKey="name" type="category" stroke="#9398a8" fontSize={12} width={120} />
          <Tooltip contentStyle={{ background: "#1f2330", border: "1px solid #2a2e3d", color: "#fff" }} />
          <Bar dataKey="value" fill="#6366f1" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="section-title">✅ Matched Skills ({result.matchedSkills.length})</div>
      <div className="chip-list">
        {result.matchedSkills.length === 0 && <span className="chip neutral">No direct matches found</span>}
        {result.matchedSkills.map((s) => (
          <span key={s} className="chip matched">{s}</span>
        ))}
      </div>

      <div className="section-title">⚠️ Missing Skills ({result.missingSkills.length})</div>
      <div className="chip-list">
        {result.missingSkills.length === 0 && <span className="chip neutral">None — great coverage!</span>}
        {result.missingSkills.map((s) => (
          <span key={s} className="chip missing">{s}</span>
        ))}
      </div>

      <div className="section-title">💡 Suggestions to Improve</div>
      <ul className="suggestion-list">
        {result.suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <button className="btn-primary" onClick={onReset} style={{ background: "#1f2330", border: "1px solid #2a2e3d" }}>
        Analyze Another Resume
      </button>
    </div>
  );
}
