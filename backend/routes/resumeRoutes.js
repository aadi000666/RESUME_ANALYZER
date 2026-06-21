const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Resume = require("../models/Resume");
const { extractTextFromFile } = require("../utils/textExtractor");
const { analyzeResume } = require("../utils/atsAnalyzer");

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".docx", ".txt"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error("Only PDF, DOCX, and TXT files are allowed."));
  },
});

/**
 * POST /api/resume/analyze
 * Upload a resume + job description, get ATS analysis back.
 */
router.post("/analyze", upload.single("resume"), async (req, res) => {
  let filePath;
  try {
    const { jobDescription, candidateName } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "Resume file is required." });
    }
    if (!jobDescription || jobDescription.trim().length < 10) {
      return res.status(400).json({ error: "Job description is required (min 10 characters)." });
    }

    filePath = req.file.path;
    const resumeText = await extractTextFromFile(filePath, req.file.originalname);

    if (!resumeText || resumeText.trim().length < 20) {
      return res.status(400).json({ error: "Could not extract readable text from this resume." });
    }

    const analysis = analyzeResume(resumeText, jobDescription);

    const resumeDoc = await Resume.create({
      fileName: req.file.originalname,
      candidateName: candidateName || "Unknown",
      resumeText,
      jobDescription,
      ...analysis,
    });

    // Clean up uploaded file after processing (text is saved in DB)
    fs.unlink(filePath, () => {});

    return res.status(201).json(resumeDoc);
  } catch (err) {
    if (filePath && fs.existsSync(filePath)) fs.unlink(filePath, () => {});
    console.error("Analyze error:", err.message);
    return res.status(500).json({ error: err.message || "Server error during analysis." });
  }
});

/**
 * GET /api/resume/history
 * Returns past analyses, most recent first.
 */
router.get("/history", async (req, res) => {
  try {
    const resumes = await Resume.find()
      .select("-resumeText -jobDescription")
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch history." });
  }
});

/**
 * GET /api/resume/:id
 * Get full detail of a single analysis.
 */
router.get("/:id", async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ error: "Not found." });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch resume." });
  }
});

/**
 * DELETE /api/resume/:id
 */
router.delete("/:id", async (req, res) => {
  try {
    await Resume.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete." });
  }
});

module.exports = router;
