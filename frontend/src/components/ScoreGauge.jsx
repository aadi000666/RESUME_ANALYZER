import React from "react";
import { PieChart, Pie, Cell } from "recharts";

function getColor(score) {
  if (score >= 75) return "#22d3a8";
  if (score >= 50) return "#fbbf24";
  return "#f87171";
}

export default function ScoreGauge({ score, size = 140 }) {
  const color = getColor(score);
  const data = [
    { value: score },
    { value: 100 - score },
  ];

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <PieChart width={size} height={size}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={size / 2 - 14}
          outerRadius={size / 2}
          startAngle={90}
          endAngle={-270}
          dataKey="value"
          stroke="none"
        >
          <Cell fill={color} />
          <Cell fill="#2a2e3d" />
        </Pie>
      </PieChart>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ fontSize: size / 4, fontWeight: 700, color }}>{score}</span>
        <span style={{ fontSize: 11, color: "#9398a8" }}>ATS Score</span>
      </div>
    </div>
  );
}
