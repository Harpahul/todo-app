# Tasko — React Frontend

A clean, production-ready React + Vite frontend for the Tasko Todo application.

## Prerequisites

- Node.js v18+
- Your backend running on `http://localhost:3000`

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Folder Structure

```
src/
├── context/
│   └── AuthContext.jsx      # Global auth state (user, token, login, logout)
├── services/
│   ├── api.js               # Axios instance with JWT interceptor
│   ├── authService.js       # signup / login API calls
│   └── taskService.js       # CRUD task API calls
├── components/
│   ├── Navbar.jsx            # Top nav with logout
│   ├── Navbar.module.css
│   ├── TaskForm.jsx          # Reusable add/edit form
│   ├── TaskForm.module.css
│   ├── TaskItem.jsx          # Single task row with inline edit
│   ├── TaskItem.module.css
│   └── ProtectedRoute.jsx    # Auth guard for private routes
├── pages/
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx         # Main task list view
│   ├── Auth.module.css       # Shared auth page styles
│   └── Dashboard.module.css
├── App.jsx                   # Router + layout
├── main.jsx                  # React entry point
└── index.css                 # Global design tokens & resets
```

## Features

- ✅ JWT auth with `localStorage` persistence
- ✅ Protected routes (redirect to /login if unauthenticated)
- ✅ Add / edit / delete tasks
- ✅ Toggle task completion
- ✅ Filter: All / Active / Completed
- ✅ Progress bar showing completion %
- ✅ Bulk clear completed tasks
- ✅ Loading states & error messages
- ✅ Auto-logout on 401 (expired token)
- ✅ Responsive design

## Backend API Contract

The frontend expects your Express backend at `http://localhost:3000` with:

| Route | Method | Auth | Body |
|---|---|---|---|
| `/auth/signup` | POST | – | `{ name, email, password }` |
| `/auth/login`  | POST | – | `{ email, password }` → `{ token, user? }` |
| `/tasks`       | GET  | Bearer JWT | – |
| `/tasks`       | POST | Bearer JWT | `{ title, description? }` |
| `/tasks/:id`   | PUT  | Bearer JWT | `{ title?, description?, completed? }` |
| `/tasks/:id`   | DELETE | Bearer JWT | – |
