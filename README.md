# HackMate

HackMate is a MERN-stack web app that helps students and developers find teammates for hackathons based on skills, interests, and goals.

---

## Features

- User registration and login (JWT)
- Secure password hashing (bcrypt)
- Edit profile: bio, skills, interests, location, university, “looking for team”
- Create / view / join / leave teams
- Search users by skill
- Browse available teams and basic hackathon list
- Responsive UI with Tailwind CSS

---

## Tech Stack

- **Frontend:** React, React Router, Axios, Tailwind CSS  
- **Backend:** Node.js, Express.js, MongoDB (Atlas), Mongoose, JWT, bcryptjs

---

## Folder Structure

```
HackMate_Final/
├── client/            # React frontend
│   └── src/
│       ├── api/       # axios config
│       ├── components/# Navbar, shared UI
│       ├── context/   # AuthContext
│       ├── pages/     # Landing, Login, Register, Dashboard, Profile, Teams...
│       ├── App.js     # Routes + protected routes
│       └── index.js   # React entry
└── server/            # Node/Express backend
    ├── config/        # db.js (Mongo connection)
    ├── middleware/    # authMiddleware.js (JWT check)
    ├── models/        # User.js, Team.js
    ├── routes/        # auth.js, user.js, team.js
    └── server.js      # Express app
```

---

## Environment Variables

### `server/.env`

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

### `client/.env`

```
REACT_APP_API_URL=http://localhost:5000/api
```

`.env` files must NOT be committed to GitHub.

---

## Run Locally

### 1. Install and run backend

```
cd server
npm install
npm run dev   # or: npm start
# backend on http://localhost:5000
```

### 2. Install and run frontend

```
cd ../client
npm install
npm start     # frontend on http://localhost:3000
```

---

## Basic API Routes

- `POST /api/auth/register` – Register
- `POST /api/auth/login` – Login
- `GET  /api/users/me` – Get current user (JWT)
- `PUT  /api/users/me` – Update profile (JWT)
- `GET  /api/users?skill=React` – Search users by skill
- `POST /api/teams` – Create team (JWT)
- `GET  /api/teams` – List teams
- `POST /api/teams/:id/join` – Join team
- `POST /api/teams/:id/leave` – Leave team

---

## Author

Built by **Sahana M** as a MERN-stack hackathon team finder.
```