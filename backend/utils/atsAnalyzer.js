const natural = require("natural");
const { SKILLS_DB } = require("./skillsDB");

const tokenizer = new natural.WordTokenizer();
const TfIdf = natural.TfIdf;

// Common resume section headers we check for (formatting score)
const EXPECTED_SECTIONS = [
  "experience", "education", "skills", "projects", "summary",
  "objective", "certifications", "contact",
];

function normalize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s.+#]/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Extracts known skills present in a block of text.
 */
function extractSkills(text) {
  const normalized = normalize(text);
  const found = new Set();

  SKILLS_DB.forEach((skill) => {
    const skillNormalized = skill.toLowerCase();
    // Use word-boundary-safe matching for short tokens, substring for phrases
    const pattern = new RegExp(
      `(?<![a-z0-9])${skillNormalized.replace(/[.+#]/g, "\\$&")}(?![a-z0-9])`,
      "i"
    );
    if (pattern.test(normalized)) {
      found.add(skill);
    }
  });

  return Array.from(found);
}

/**
 * Detects which expected resume sections are present.
 */
function detectSections(text) {
  const lower = text.toLowerCase();
  const present = EXPECTED_SECTIONS.filter((s) => lower.includes(s));
  return present;
}

/**
 * TF-IDF + cosine-similarity based contextual relevance score
 * between resume text and job description.
 */
function computeTextSimilarity(resumeText, jdText) {
  const tfidf = new TfIdf();
  tfidf.addDocument(normalize(resumeText));
  tfidf.addDocument(normalize(jdText));

  const terms = new Set([
    ...tokenizer.tokenize(normalize(resumeText)),
    ...tokenizer.tokenize(normalize(jdText)),
  ]);

  let vecA = [];
  let vecB = [];

  terms.forEach((term) => {
    vecA.push(tfidf.tfidf(term, 0));
    vecB.push(tfidf.tfidf(term, 1));
  });

  const dot = vecA.reduce((sum, val, i) => sum + val * vecB[i], 0);
  const magA = Math.sqrt(vecA.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(vecB.reduce((sum, val) => sum + val * val, 0));

  if (magA === 0 || magB === 0) return 0;
  return dot / (magA * magB);
}

/**
 * Main ATS scoring function.
 * Combines: keyword/skill match %, TF-IDF contextual similarity,
 * and resume formatting/section completeness.
 */
function analyzeResume(resumeText, jobDescription) {
  const resumeSkills = extractSkills(resumeText);
  const jdSkills = extractSkills(jobDescription);

  const matchedSkills = jdSkills.filter((skill) => resumeSkills.includes(skill));
  const missingSkills = jdSkills.filter((skill) => !resumeSkills.includes(skill));

  const keywordScore =
    jdSkills.length > 0 ? (matchedSkills.length / jdSkills.length) * 100 : 50;

  const similarity = computeTextSimilarity(resumeText, jobDescription);
  const contextScore = Math.min(similarity * 100 * 3, 100); // scaled for realistic spread

  const sectionsFound = detectSections(resumeText);
  const sectionScore = (sectionsFound.length / EXPECTED_SECTIONS.length) * 100;

  // Basic formatting heuristics
  const wordCount = resumeText.split(/\s+/).filter(Boolean).length;
  let formatScore = 100;
  if (wordCount < 150) formatScore -= 30; // too short
  if (wordCount > 1500) formatScore -= 15; // too long
  if (!/[\w.+-]+@[\w-]+\.[\w.-]+/.test(resumeText)) formatScore -= 15; // no email found
  if (!/\d{10}|\+\d{1,3}[\s-]?\d{8,10}/.test(resumeText)) formatScore -= 10; // no phone found
  formatScore = Math.max(formatScore, 0);

  // Weighted final ATS score
  const atsScore = Math.round(
    keywordScore * 0.5 + contextScore * 0.25 + sectionScore * 0.15 + formatScore * 0.1
  );

  const suggestions = [];
  if (missingSkills.length > 0) {
    suggestions.push(
      `Add these missing keywords/skills if relevant: ${missingSkills.slice(0, 8).join(", ")}.`
    );
  }
  if (sectionScore < 80) {
    const missingSections = EXPECTED_SECTIONS.filter(
      (s) => !sectionsFound.includes(s)
    );
    suggestions.push(
      `Consider adding clear sections for: ${missingSections.join(", ")}.`
    );
  }
  if (wordCount < 150) {
    suggestions.push("Your resume looks too short — add more detail about projects and achievements.");
  }
  if (wordCount > 1500) {
    suggestions.push("Your resume is quite long — try to make it more concise (ideally 1-2 pages).");
  }
  if (!/[\w.+-]+@[\w-]+\.[\w.-]+/.test(resumeText)) {
    suggestions.push("No email address detected — make sure your contact info is clearly visible (not inside an image).");
  }
  if (matchedSkills.length === jdSkills.length && jdSkills.length > 0) {
    suggestions.push("Great match! Your resume covers all key skills mentioned in the job description.");
  }

  return {
    atsScore: Math.min(Math.max(atsScore, 0), 100),
    keywordScore: Math.round(keywordScore),
    sectionScore: Math.round(sectionScore),
    formatScore: Math.round(formatScore),
    extractedSkills: resumeSkills,
    matchedSkills,
    missingSkills,
    suggestions,
  };
}

module.exports = { analyzeResume, extractSkills };
