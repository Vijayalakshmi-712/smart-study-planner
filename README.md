# Smart Study Planner

A MERN Stack application for students to organise study sessions, view reminders and track daily progress.

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas account
- VS Code and Postman

## Folder structure
- `client/` - React + Vite frontend
- `server/` - Express + MongoDB backend

## Setup

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env`, then set `MONGO_URI` and a long random `JWT_SECRET`.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
```
Copy `.env.example` to `.env`.
```bash
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/sessions` | List own sessions (JWT) |
| POST | `/api/sessions` | Create session (JWT) |
| GET | `/api/sessions/:id` | Read own session (JWT) |
| PUT | `/api/sessions/:id` | Update own session (JWT) |
| DELETE | `/api/sessions/:id` | Delete own session (JWT) |

For protected endpoints, send `Authorization: Bearer YOUR_TOKEN`.

## Environment variable names
Server: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`
Client: `VITE_API_URL`
Never commit `.env` files.

## Features
- Register, login and logout
- Password hashing with bcrypt and JWT authentication
- User-specific protected study session APIs
- Create, view, edit and delete sessions
- Mark sessions completed or pending
- Today's dashboard, Due Now and Overdue labels
- Daily completed-session and minutes summary

## Sample AI prompts
1. "Create a Mongoose schema for a study session with validation." Review: checked required fields and adjusted the date/time field format.
2. "Help debug this Express JWT authentication middleware." Review: verified token handling and tested missing/invalid tokens.
3. "Create a React dashboard that displays today's sessions and completed minutes." Review: checked date filtering and tested empty and populated dashboard states.

## Test login
Register a new account from the application. No default credentials are included.

## Notes
- Reminders are displayed inside the app only; no email, SMS or push notification service is used.
- Do not upload `node_modules` or `.env`.
- If deployment cannot be completed, record a short demo of the app running locally.
