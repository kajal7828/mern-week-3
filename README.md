# MERN Week 3 – Full Stack Task Manager

A complete MERN task manager with JWT authentication, protected routes, task CRUD, filtering, dashboard statistics, and profile image upload.

## Tech Stack
- React 19, Vite, React Router, Axios, Context API
- Node.js, Express 5, MongoDB, Mongoose
- JWT, bcryptjs, Multer

## Project Structure
```text
mern-week-3/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/authMiddleware.js
│   ├── models/Task.js
│   ├── models/User.js
│   ├── routes/
│   ├── uploads/
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/components/
    ├── src/context/
    ├── src/pages/
    ├── src/services/
    └── src/App.jsx
```

## Setup

### 1. Start MongoDB
Run MongoDB Community locally or use MongoDB Atlas. Set `MONGO_URI` in `backend/.env`.

Local example:
```env
MONGO_URI=mongodb://127.0.0.1:27017/mern_task_manager
JWT_SECRET=use_a_long_random_secret
FRONTEND_URL=http://localhost:5173
PORT=5000
```

### 2. Install and run backend
```bash
cd backend
npm install
npm run dev
```

### 3. Install and run frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```

Open: http://localhost:5173

## Features
Registration, login, logout, JWT sessions, protected pages, profile update, profile image upload, task creation/edit/delete/status toggle, search, status/priority filters, date/priority sorting, and dashboard statistics.

## API
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/register | Register user |
| POST | /auth/login | Login user |
| GET | /auth/profile | Get profile (Bearer token) |
| PUT | /auth/profile | Update name (Bearer token) |
| POST | /auth/profile/image | Upload profile image (Bearer token) |
| GET | /tasks/stats | Dashboard stats (Bearer token) |
| GET | /tasks | Filter/search/sort tasks (Bearer token) |
| POST | /tasks | Create task (Bearer token) |
| GET | /tasks/:id | Get owned task (Bearer token) |
| PUT | /tasks/:id | Update owned task (Bearer token) |
| DELETE | /tasks/:id | Delete owned task (Bearer token) |

## Postman Testing
1. Register: POST `/auth/register` with `name`, `email`, `password`.
2. Copy the returned `token`.
3. Set Authorization header to `Bearer <token>` for protected requests.
4. Test login, profile, and task CRUD.
5. Filter tasks with query parameters: `status=pending`, `priority=high`, `search=meeting`, `sort=dueDate`, `order=asc`.
6. Upload: POST `/auth/profile/image` with form-data key `image` and a JPG/PNG/WEBP file.

## Browser Testing
1. Open the home page.
2. Register, then verify redirect to dashboard.
3. Add tasks and verify MongoDB persistence.
4. Edit, complete, and delete tasks.
5. Test search and filters.
6. Open profile and upload an image.
7. Logout and verify protected routes redirect to login.

## Chromebook
Keep this project in Linux files or VS Code. Run backend and frontend in two terminals. Keep MongoDB Atlas or a local MongoDB instance running.
