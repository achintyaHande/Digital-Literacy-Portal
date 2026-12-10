# SeniorConnect Backend (Flask + PostgreSQL)

REST API for user authentication, senior progress sync, guardian/caregiver monitoring, admin lesson management, and user feedback.

---

## Plain-Language File Guide (For Project Review)

### Backend (`backend/`)
- `app.py` — Creates the Flask application, connects extensions (`SQLAlchemy`, `Migrate`, `JWT`, `CORS`), registers all `/api/*` route blueprints, and provides `/api/health` and JSON error handlers.
- `config.py` — Reads secrets and `DATABASE_URL` from environment variables (converting `postgres://` to `postgresql://` for SQLAlchemy 2.x) with a local SQLite fallback for quick local testing.
- `extensions.py` — Holds the shared `db`, `migrate`, `jwt`, and `cors` instances so models and routes can import them cleanly without circular imports.
- `models.py` — Defines the 7 database tables: `users`, `caregiver_links`, `lessons_read`, `simulator_done`, `quiz_scores`, `lessons` (`JSONB` on PostgreSQL), and `feedback`.
- `auth_utils.py` — Provides password-safe invite code generation (`generate_invite_code`), JWT role checks (`role_required`), lesson ID validation, and `serialize_progress` matching the frontend `localStorage` format.
- `routes/auth.py` — Register (senior or caregiver), Login (returns JWT), and `/api/auth/me`.
- `routes/progress.py` — `GET /api/progress`, `PUT /api/progress` (merges local progress and keeps best quiz scores), plus `POST` endpoints for individual lessons, simulator tasks, and quiz scores.
- `routes/caregiver.py` — Lets a caregiver link to a senior using the senior's 6-character invite code and view only their linked seniors' progress.
- `routes/admin.py` — Lets an admin list/create/edit/delete lessons, inspect user progress counts, and read submitted feedback.
- `routes/feedback.py` — Saves 1–5 star ratings and optional comments from signed-in or guest users.
- `seed.py` — Idempotently populates demo senior, caregiver, and admin accounts plus all 9 lessons (`calling` through `linkclicked`).

### Frontend Additions (`src/`)
- `src/api.js` — Small `fetch` wrapper using `VITE_API_URL` and the stored JWT token. If `VITE_API_URL` is unset or the API is offline, the app keeps working in guest/`localStorage` mode.
- `src/pages/Auth.jsx` — Sign-in, registration, guest-mode button, and account card showing a senior's invite code for guardians.
- `src/pages/Caregiver.jsx` — Guardian dashboard to link a senior by invite code and inspect each senior's lessons, simulator tasks, and quiz scores.
- `src/pages/Admin.jsx` — Admin panel to add/edit/delete lessons, view registered users, and review feedback.
- `src/components/FeedbackCard.jsx` — 1–5 rating and comment card embedded on the Progress page (with `localStorage` fallback when offline).

---

## Local Setup

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # or create .env with SECRET_KEY, JWT_SECRET_KEY, DATABASE_URL

flask --app app:create_app db upgrade
python seed.py
flask --app app:create_app run --port 5000
```

### Demo Accounts (from `seed.py`)
- **Senior:** `ramesh@seniorconnect.demo` / `Senior123` (Invite code: `SC1001`)
- **Caregiver / Guardian:** `ananya@seniorconnect.demo` / `Caregiver123`
- **Admin:** `admin@seniorconnect.demo` / `Admin123`

---

## API Endpoints (`/api`)

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/register` | Public | Register `senior` or `caregiver` |
| POST | `/api/auth/login` | Public | Sign in and get JWT |
| GET | `/api/auth/me` | JWT | Current user profile |
| GET | `/api/progress` | JWT | Fetch saved progress |
| PUT | `/api/progress` | JWT | Merge `localStorage` progress |
| POST | `/api/progress/lesson/<id>` | JWT | Mark lesson read |
| POST | `/api/progress/simulator/<id>` | JWT | Mark simulator task done |
| POST | `/api/progress/quiz/<id>` | JWT | Save quiz score (keeps best) |
| POST | `/api/feedback` | Optional JWT | Submit 1–5 rating and comment |
| POST | `/api/caregiver/link` | Caregiver | Link a senior by `invite_code` |
| GET | `/api/caregiver/seniors` | Caregiver | List linked seniors and progress |
| GET | `/api/caregiver/seniors/<id>/progress` | Caregiver | View one linked senior's progress |
| GET | `/api/lessons` | Public | List published lessons |
| GET/POST/PUT/DELETE | `/api/admin/lessons` | Admin | Manage curriculum lessons |
| GET | `/api/admin/users` | Admin | List users and progress counts |
| GET | `/api/admin/feedback` | Admin | List user feedback |

---

## Deployment Notes (Neon + Render + Vercel)

1. **PostgreSQL (Neon or Supabase free tier):**
   Create a database and copy the `postgresql://...` connection string (with `?sslmode=require`).
2. **Backend API (Render Web Service):**
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt && flask --app app:create_app db upgrade`
   - Start Command: `gunicorn app:app`
   - Environment Variables: `SECRET_KEY`, `JWT_SECRET_KEY`, `DATABASE_URL`, `CORS_ORIGINS=https://digital-literacy-portal-khaki.vercel.app`
   - Run `python seed.py` once from the Render shell if you want the demo accounts and 9 lessons preloaded.
3. **Frontend (Vercel):**
   - Add `VITE_API_URL=https://<your-render-service>.onrender.com` in Vercel Project Settings -> Environment Variables and redeploy.
   - Without `VITE_API_URL`, the frontend automatically stays in offline-first guest mode using `localStorage`.
