// A reasonably broad skill dictionary used for extraction/matching.
// You can extend this list anytime - it directly improves ATS accuracy.

const SKILLS_DB = [
  // Programming Languages
  "javascript", "typescript", "python", "java", "c++", "c#", "c", "go", "golang",
  "rust", "ruby", "php", "kotlin", "swift", "scala", "r", "matlab", "dart",

  // Frontend
  "react", "react.js", "redux", "next.js", "vue", "vue.js", "angular", "svelte",
  "html", "html5", "css", "css3", "sass", "tailwind", "tailwindcss", "bootstrap",
  "jquery", "webpack", "vite", "three.js",

  // Backend
  "node.js", "nodejs", "express", "express.js", "django", "flask", "fastapi",
  "spring", "spring boot", "laravel", "ruby on rails", ".net", "asp.net",
  "graphql", "rest api", "restful api", "microservices", "websocket",

  // Databases
  "mongodb", "mysql", "postgresql", "postgres", "sqlite", "redis", "oracle",
  "sql server", "firebase", "dynamodb", "cassandra", "elasticsearch",

  // Cloud / DevOps
  "aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "jenkins",
  "ci/cd", "terraform", "ansible", "linux", "nginx", "git", "github", "gitlab",
  "bitbucket",

  // Data / AI / ML
  "machine learning", "deep learning", "nlp", "natural language processing",
  "computer vision", "tensorflow", "pytorch", "keras", "scikit-learn", "pandas",
  "numpy", "opencv", "data analysis", "data science", "data visualization",
  "spacy", "nltk", "llm", "large language models", "generative ai", "openai",
  "huggingface", "seaborn", "matplotlib", "power bi", "tableau",

  // Mobile
  "android", "ios", "react native", "flutter", "swiftui",

  // Tools / Methodologies
  "agile", "scrum", "jira", "figma", "postman", "unit testing", "jest",
  "selenium", "tdd", "object oriented programming", "oop", "data structures",
  "algorithms", "system design", "api integration", "version control",

  // Soft skills
  "communication", "leadership", "teamwork", "problem solving", "time management",
  "project management", "critical thinking", "collaboration", "adaptability",
];

module.exports = { SKILLS_DB };
