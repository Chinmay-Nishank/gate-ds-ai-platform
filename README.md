# GATE DS & AI Educational Platform

A modern, scalable educational platform for GATE Data Science & Artificial Intelligence preparation.
Built with **FastAPI** (Python backend) and **React** (Vite frontend).

## Prerequisites
- Python 3.9+
- Node.js 18+

## Local Setup

### 1. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
python seed_data.py # Seeds the SQLite database with subjects, a test, and users

# Run the backend server
uvicorn main:app --reload
# It runs on http://localhost:8000
```

### 2. Frontend Setup (React)
Open a new terminal.
```bash
cd frontend
npm install
npm run dev
# It runs on http://localhost:5173
```

## Default Users (from seed_data.py)
- **Admin**: `admin@gate.com` / `admin123`
- **Student**: `student@gate.com` / `student123`

## Deployment Instructions

### Backend (Render or Railway)
1. Commit the code to GitHub.
2. In Render, create a new **Web Service**.
3. Select the repository. 
4. **Root Directory**: `backend`
5. **Build Command**: `pip install -r requirements.txt` (or use a `requirements.txt` deployed with `gunicorn`).
6. **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7. Ensure to add the SQLite DB securely, or ideally, upgrade the `SQLALCHEMY_DATABASE_URL` in `database.py` to a PostgreSQL database provisioned on Render/Railway.

### Frontend (Vercel or Netlify)
1. In Vercel, create a new project.
2. Select the repository and set **Root Directory** to `frontend`.
3. Framework preset usually auto-detects `Vite`.
4. Build command: `npm run build`
5. Output Directory: `dist`
6. Before deploying, ensure you change the `BASE_URL` in `src/api.js` from `http://localhost:8000` to your deployed backend URL.

## Features Included
- Clean, aesthetic, responsive UI with glassmorphism.
- RESTful FastAPI backend.
- Subject-wise syllabus mapping.
- Daily interactive MCQ mock tests with score tracking.
- Interactive user dashboard showing progress.
- Admin dashboard to push live exam updates.
