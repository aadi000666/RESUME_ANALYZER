const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true },
    candidateName: { type: String, default: "Unknown" },
    resumeText: { type: String, required: true },
    jobDescription: { type: String, required: true },
    extractedSkills: { type: [String], default: [] },
    matchedSkills: { type: [String], default: [] },
    missingSkills: { type: [String], default: [] },
    atsScore: { type: Number, default: 0 },
    keywordScore: { type: Number, default: 0 },
    sectionScore: { type: Number, default: 0 },
    formatScore: { type: Number, default: 0 },
    suggestions: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", ResumeSchema);
