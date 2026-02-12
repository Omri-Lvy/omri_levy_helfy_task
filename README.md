# Task Manager App

## Setup & Run

### Backend

1. `cd backend`
2. `npm install`
3. `npm run dev` — development (tsx watch, port 4000)  
   or `npm run build && npm start` — production (compiled JS)

**Optional:** In `backend/.env` set:

- `PORT` — server port (default `4000`)
- `CORS_ORIGIN` — e.g. `http://localhost:5173` for Vite. Comma-separated for multiple origins.

### Frontend

1. `cd frontend`
2. `npm install`
3. `npm run dev` — dev server (Vite, default http://localhost:5173)

**Optional:** In `frontend/.env` set:

- `VITE_SERVER_BASE_URL` — API base URL (default `http://localhost:4000/api`)

### Running Both

- Terminal 1: `cd backend && npm run dev`
- Terminal 2: `cd frontend && npm run dev`
- Backend: http://localhost:4000
- Frontend: http://localhost:5173

---

## API Documentation

**Base URL:** `http://localhost:4000/api/tasks`

### Task model

| Field       | Type              | Required        | Description                           |
| ----------- | ----------------- | --------------- | ------------------------------------- |
| id          | number            | (set by server) | Task ID (integer, > 0)                |
| title       | string            | yes             | Non-empty string                      |
| description | string            | yes             | Non-empty string                      |
| priority    | string            | yes             | One of: `"low"`, `"medium"`, `"high"` |
| completed   | boolean           | (set by server) | Completion status (default `false`)   |
| createdAt   | string (ISO date) | (set by server) | Creation time                         |

### Endpoints

| Method | Path                  | Description                                      |
| ------ | --------------------- | ------------------------------------------------ |
| GET    | `/`                   | Get all tasks                                    |
| POST   | `/`                   | Create task (body: title, description, priority) |
| PUT    | `/:id`                | Update task by ID                                |
| DELETE | `/:id`                | Delete task by ID                                |
| PATCH  | `/:id/status?status=` | Set completion (`true`/`false`)                  |

**Create (POST)** — Request body:

```json
{
  "title": "string (required, non-empty)",
  "description": "string (required, non-empty)",
  "priority": "low | medium | high"
}
```

Response: `201 Created` with the created task (server sets `id`, `completed: false`, `createdAt`).

**Update (PUT)** — Request body: any subset of `title`, `description`, `priority` (non-empty where provided).

**Status (PATCH)** — Query only: `?status=true` or `?status=false`. No request body.

**Delete (DELETE)** — Response: `204 No Content` (no body).

### Error responses

JSON body, e.g. `{ "message": "Human-readable error message" }`.  
Common codes: `400` (validation), `404` (task not found), `500` (server error).

---

## Assumptions & Design Decisions

- **In-memory storage** — No database; tasks reset on server restart.
- **Task IDs** — Numeric, assigned by the server on create.
- **Status toggle** — `PATCH .../status?status=true|false` (query param, no body) to avoid body-parser issues and keep the endpoint idempotent.
- **Validation** — Middleware + services; invalid/missing data returns 400 with a clear message.
- **Backend structure** — Data → Services → Controllers → Routers; TypeScript throughout.
- **Frontend styling** — CSS variables in `style/variables.css`; one stylesheet per major component under `style/`.
- **CORS** — Enabled for the frontend origin (e.g. `http://localhost:5173`).

## Time Management

- **Time spent on each part** - About 2 hours on each
