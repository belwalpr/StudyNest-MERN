# StudyNest — Student Learning Portal

A beginner-friendly MERN educational project. Students can share subject notes, practise with multiple-choice quizzes, and review their quiz history.

## Technology
- MongoDB + Mongoose — database
- Express.js + Node.js — REST API
- React + Vite — user interface
- JWT + bcrypt — authentication

## Features
- Student registration and login
- Search and read study notes
- Add and delete your own notes
- Take multiple-choice quizzes with explanations
- Save quiz scores and review progress

## Run locally

Install Node.js and MongoDB Community Server, or use MongoDB Atlas.

### Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env`, then set your MongoDB connection and a long random JWT secret.
```bash
npm run seed
npm run dev
```
API: http://localhost:5000

### Frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## API routes
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/notes`
- POST `/api/notes` (login required)
- DELETE `/api/notes/:id` (your own notes)
- GET `/api/quizzes`
- GET `/api/quizzes/:id`
- POST `/api/quizzes/:id/submit` (login required)
- GET `/api/quizzes/progress/mine` (login required)

## Deployment
Live Demo: **TODO — add the real deployed frontend URL after hosting.**

Set `VITE_API_URL` on the frontend host to the backend URL ending in `/api`. Set `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL` on the backend host.

## Before evaluation
Test registration, login, note creation/deletion, quizzes and progress on the deployed website. Add screenshots and the actual live link here. Never commit `.env` or passwords.
