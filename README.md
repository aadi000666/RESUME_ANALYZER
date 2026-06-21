# 🧠 Smart Resume Analyzer & ATS

Full-stack MERN project: ek user resume upload karta hai + job description paste karta hai, aur ye AI/NLP engine resume ko analyze karke ATS-style match score, matched/missing skills, aur improvement suggestions deta hai.

## 🏗 Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | React (Vite), Recharts (charts), Axios |
| Backend  | Node.js + Express |
| Database | MongoDB (Mongoose) |
| AI/NLP   | `natural` (TF-IDF + cosine similarity) + custom skills dictionary for keyword/skill extraction |
| File parsing | `pdf-parse` (PDF), `mammoth` (DOCX) |

> Note: Isme koi paid LLM API (OpenAI/Gemini) use nahi hua — pura NLP engine local hai (`natural` library + custom skill dictionary). Isse cost zero rehta hai aur deploy karna bhi easy hai. Agar aage LLM-based smarter analysis chaiye, `backend/utils/atsAnalyzer.js` me ek LLM call easily add ho sakta hai.

## 📂 Project Structure

```
smart-ats/
├── backend/
│   ├── models/Resume.js          # MongoDB schema
│   ├── routes/resumeRoutes.js    # /api/resume/* endpoints
│   ├── utils/textExtractor.js    # PDF/DOCX/TXT -> plain text
│   ├── utils/atsAnalyzer.js      # Core ATS scoring engine (NLP)
│   ├── utils/skillsDB.js         # Skills dictionary
│   ├── uploads/                  # Temp file storage (auto-cleared)
│   └── server.js                 # Express app entry
└── frontend/
    ├── src/components/UploadForm.jsx
    ├── src/components/ResultDashboard.jsx
    ├── src/components/HistoryView.jsx
    ├── src/components/ScoreGauge.jsx
    └── src/App.jsx
```

## ⚙️ How the ATS Scoring Works

1. Resume file (PDF/DOCX/TXT) se plain text extract hota hai.
2. Resume text + job description dono se known **skills/keywords** extract hote hain (custom dictionary, 150+ terms).
3. **Keyword Match %** = (matched skills / JD ke total skills) × 100.
4. **Context Score** = TF-IDF + cosine similarity (resume vs JD overall semantic closeness).
5. **Section Score** = kya resume me Experience, Education, Skills, Projects, Summary jaisi sections hain.
6. **Format Score** = resume length, email/phone presence jaisi basic ATS-friendliness checks.
7. Final **ATS Score** = weighted combination (50% keyword + 25% context + 15% sections + 10% format).
8. Result ke saath actionable **suggestions** bhi milte hain (missing keywords, missing sections, etc).

---

## 🚀 Local Setup (apne laptop par chalane ke liye)

### 1. MongoDB ready karo
- Local MongoDB install karo, OR
- Free MongoDB Atlas cluster banao: https://www.mongodb.com/cloud/atlas → "Connect" → connection string copy karo.

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# .env me MONGO_URI apna daalo (local ya Atlas)
npm run dev      # nodemon se (auto-restart)
# ya
npm start
```
Backend `http://localhost:5000` par chalega.

### 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (already set)
npm run dev
```
Frontend `http://localhost:5173` par chalega — yahi browser me kholo.

---

## 📤 GitHub Par Upload Kaise Kare

Tere terminal me (project ke root folder `smart-ats` ke andar):

```bash
cd smart-ats
git init
git add .
git commit -m "Initial commit: Smart Resume Analyzer & ATS"
```

Ab GitHub par jaake naya repo banao (bina README/license ke, empty repo) — github.com → "New repository". Repo bana lene ke baad:

```bash
git branch -M main
git remote add origin https://github.com/aadi000666/smart-resume-ats.git
git push -u origin main
```

(`aadi000666/smart-resume-ats` apne actual GitHub username/repo-name se replace kar dena.)

> Important: `.env` files already `.gitignore` me hain, isliye tumhara MongoDB password/secrets GitHub par kabhi upload nahi honge. Sirf `.env.example` jayega — wahi sahi tareeka hai.

---

## 🌍 Live Deploy Kaise Kare (Step-by-Step, pehli baar deploy karne walo ke liye)

Yeh project 2 hisso me deploy hoga: **Backend (API + DB)** aur **Frontend (React app)**. Dono alag platforms par deploy karna sabse easy hai.

### Step 1 — MongoDB Atlas (Database, free)
1. https://www.mongodb.com/cloud/atlas par free account banao.
2. "Build a Database" → Free tier (M0) cluster create karo.
3. Database user banao (username/password set karo, yaad rakhna).
4. "Network Access" me "Allow access from anywhere" (0.0.0.0/0) add karo — taaki Render/Railway connect kar sake.
5. "Connect" → "Drivers" → connection string copy karo, jaise:
   `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/smart_ats`

### Step 2 — Backend Deploy (Render.com — free, recommended)
1. https://render.com par GitHub se sign up karo.
2. "New +" → "Web Service" → apna GitHub repo connect karo.
3. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
4. "Environment Variables" me add karo:
   - `MONGO_URI` = (Atlas se copy kiya wala connection string)
   - `PORT` = `5000` (Render khud bhi PORT deta hai, but safe rehta hai)
   - `CLIENT_URL` = (abhi ke liye `*` rakh sakte ho, baad me frontend ka URL daal dena)
5. "Create Web Service" pe click karo. 2-3 min me deploy ho jayega.
6. Deploy hone ke baad tumhe ek URL milega jaise: `https://smart-ats-backend.onrender.com`
   - Test karo browser me khol ke: dikhna chahiye `{"message": "Smart Resume Analyzer & ATS API is running."}`

> Alternative free options: **Railway.app** ya **Cyclic.sh** — process almost same hai (GitHub connect → root dir `backend` → env vars → deploy).

### Step 3 — Frontend Deploy (Vercel — free, recommended)
1. https://vercel.com par GitHub se sign up karo.
2. "Add New" → "Project" → apna repo import karo.
3. Settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite (auto-detect ho jayega)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. "Environment Variables" me add karo:
   - `VITE_API_URL` = `https://smart-ats-backend.onrender.com/api` (Step 2 wala backend URL + `/api`)
5. "Deploy" pe click karo. 1-2 min me live ho jayega, URL milega jaise: `https://smart-ats.vercel.app`

> Alternative: **Netlify** — same process, "Site settings → Build & Deploy → Environment" me `VITE_API_URL` daalna.

### Step 4 — CORS Fix (zaroori step, log na bhulna!)
1. Render dashboard par wapis jao → backend service → "Environment" → `CLIENT_URL` ko update karo apne Vercel URL se: `https://smart-ats.vercel.app`
2. Backend service ko "Manual Deploy" → "Redeploy" karo taaki naya CORS setting apply ho.

Ab tumhara pura project live hai — frontend URL kisi ke saath bhi share kar sakte ho!

---

## 🐛 Common Deployment Issues (aur fix)

| Problem | Fix |
|---|---|
| Frontend pe "Network Error" / CORS error | Backend ke `CLIENT_URL` env var ko exact frontend URL se match karo (https ke saath, trailing slash ke bina) |
| Render free tier "spin down" ho jata hai idle time pe | Normal hai free tier me — pehli request thodi slow (15-30 sec) aayegi, fir normal |
| MongoDB connection fail | Atlas me "Network Access" → 0.0.0.0/0 allow karna na bhulo |
| File upload fail (large files) | `multer` limit 5MB set hai (`routes/resumeRoutes.js`) — chaho to badha sakte ho |
| "Cannot find module" on deploy | Root Directory setting check karo — backend/frontend dono alag deploy hote hain, root directory sahi set hona chahiye |

---

## 🔮 Future Improvements (ideas)

- LLM API (OpenAI/Gemini/Claude) integrate karke deeper semantic analysis aur personalized resume rewrite suggestions.
- User authentication (login/signup) — abhi koi auth nahi hai, koi bhi access kar sakta hai.
- Resume PDF export with annotated suggestions.
- Bulk resume comparison for HR (multiple candidates ek JD ke against rank karna).

---

Built with ❤️ — MERN + NLP project.
