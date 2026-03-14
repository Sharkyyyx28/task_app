# Task Management Application

Production-ready task manager with Express API, MongoDB, JWT auth over HttpOnly cookies, AES-GCM encryption for task descriptions, and a Next.js client.

## Architecture
- Backend: Express, MongoDB via Mongoose, JWT auth, bcrypt, validation, helmet, rate limiting, CORS, cookie-based sessions.
- Frontend: Next.js with protected routes, API integration, responsive UI, search/filter/pagination.
- Security: Hashed passwords, HttpOnly cookies with sameSite/secure options, AES-256-GCM encryption for descriptions, input validation, rate limiting, JSON-only body parsing.

## Folder Structure
- backend/
  - config/: database connection
  - controllers/: auth and task logic
  - middleware/: auth guard and validation handler
  - models/: Mongoose schemas
  - routes/: API routes
  - utils/: crypto and JWT helpers
- frontend/
  - components/: layout, forms, lists
  - hooks/: auth context
  - pages/: Next.js pages
  - services/: API wrapper
  - styles/: global styles

## Prerequisites
- Node.js 18+
- MongoDB running locally or via a cloud provider

## Environment Variables
Create `.env` files based on the provided examples.

### backend/.env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskapp
JWT_SECRET=change_me
JWT_EXPIRES_IN=1d
COOKIE_DOMAIN=localhost
COOKIE_SECURE=false
FRONTEND_URL=http://localhost:3000
ENCRYPTION_KEY=32_character_key_change_me
```
`ENCRYPTION_KEY` must be 32 characters (AES-256). Set `COOKIE_SECURE=true` and `COOKIE_DOMAIN` to your domain in production.

### frontend/.env
```
NEXT_PUBLIC_API_BASE=http://localhost:5000/api
```

## Setup
Install dependencies in both apps:
```
cd backend && npm install
cd ../frontend && npm install
```

### Development
Run backend:
```
npm run dev
```
Run frontend:
```
npm run dev
```
The app will be available at http://localhost:3000 with the API on http://localhost:5000.

### Production Build
Backend:
```
npm start
```
Frontend:
```
npm run build
npm start
```

## Deployment
### Docker
Backend:
```
cd backend
docker build -t task-backend .
docker run -p 5000:5000 --env-file .env task-backend
```
Frontend:
```
cd frontend
docker build -t task-frontend .
docker run -p 3000:3000 --env-file .env task-frontend
```

### Render (example)
`render.yaml` provisions two services using the Dockerfiles. Set synced secrets for `MONGO_URI`, `JWT_SECRET`, and `ENCRYPTION_KEY`. Update `COOKIE_DOMAIN`, `FRONTEND_URL`, and `NEXT_PUBLIC_API_BASE` to your deployed hostnames.

### Vercel (frontend)
Deploy `frontend` to Vercel. Set `NEXT_PUBLIC_API_BASE` to your backend URL (HTTPS). Backend stays on Render or another Node host with `COOKIE_SECURE=true`.

## API
Base URL: `{BACKEND_URL}/api`

### Auth
- POST /auth/register
  - Body: `{ "name": "Jane", "email": "jane@example.com", "password": "strongpass" }`
  - Sets HttpOnly cookie, returns `{ user }`
- POST /auth/login
  - Body: `{ "email": "jane@example.com", "password": "strongpass" }`
  - Sets HttpOnly cookie, returns `{ user }`
- GET /auth/me
  - Auth required (cookie)
  - Returns `{ user }`
- POST /auth/logout
  - Clears cookie

### Tasks
All task routes require the auth cookie.
- POST /tasks
  - Body: `{ "title": "Task", "description": "details", "status": "Pending" }`
  - Creates task with encrypted description
- GET /tasks
  - Query: `page`, `limit`, `status`, `search`
  - Returns `{ tasks, page, totalPages, total }`
- PATCH /tasks/:id
  - Body: any of `title`, `description`, `status`
- DELETE /tasks/:id

## Frontend Usage
- Register or log in to receive the session cookie.
- Dashboard supports creating, editing, deleting tasks, filtering by status, searching by title, and paginating results.
- Routes are protected; unauthenticated users are redirected to login.

## Deployment
- Vercel: deploy `frontend`, set `NEXT_PUBLIC_API_BASE` to your API URL.
- Render/any Node host: deploy `backend`, set environment variables, and ensure `COOKIE_SECURE=true` with HTTPS. Set CORS origin to the frontend URL via `FRONTEND_URL`.

## Notes
- Task descriptions are stored encrypted with AES-256-GCM and decrypted per response.
- Passwords are hashed with bcrypt using per-user salts.
- Validation rejects malformed input and returns structured errors.
- Rate limiting and helmet are enabled by default on the API.
