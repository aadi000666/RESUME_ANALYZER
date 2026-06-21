import React, { useEffect, useState } from "react";
import { getHistory, getResumeById, deleteResume } from "../api";

function scoreColor(score) {
  if (score >= 75) return "#22d3a8";
  if (score >= 50) return "#fbbf24";
  return "#f87171";
}

export default function HistoryView({ onSelect }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getHistory();
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleClick = async (id) => {
    const res = await getResumeById(id);
    onSelect(res.data);
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    await deleteResume(id);
    load();
  };

  if (loading) {
    return (
      <div className="card loading-state">
        <div className="spinner"></div>
        <p>Loading history...</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="card empty-state">
        <p>No analyses yet. Upload a resume to get started!</p>
      </div>
    );
  }

  return (
    <div className="card">
      <table className="history-table">
        <thead>
          <tr>
            <th>Candidate</th>
            <th>File</th>
            <th>ATS Score</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {history.map((r) => (
            <tr key={r._id} onClick={() => handleClick(r._id)}>
              <td>{r.candidateName}</td>
              <td>{r.fileName}</td>
              <td>
                <span
                  className="score-pill"
                  style={{
                    background: `${scoreColor(r.atsScore)}22`,
                    color: scoreColor(r.atsScore),
                  }}
                >
                  {r.atsScore}/100
                </span>
              </td>
              <td>{new Date(r.createdAt).toLocaleDateString()}</td>
              <td>
                <button
                  onClick={(e) => handleDelete(e, r._id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#f87171",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
