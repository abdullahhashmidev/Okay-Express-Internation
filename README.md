# Okay Express International (OEI)

A full-stack logistics and courier management platform with shipment tracking, an AI-powered support chat, an analytics dashboard and Google sign-in. Built to show production-style frontend and backend architecture.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)

## Features

- 🌍 Shipment tracking with status updates
- 🤖 AI-powered customer support chat widget
- 📊 Analytics dashboard
- 🔐 Authentication with Google OAuth and Supabase Auth
- 📱 Responsive UI built with Tailwind CSS v4
- ⚡ Type-safe frontend with React, TypeScript and Vite
- 🗄️ REST API with Express and Supabase (PostgreSQL)

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, TypeScript, Vite, Tailwind CSS v4, Framer Motion |
| Backend | Node.js, Express |
| Database and auth | Supabase (PostgreSQL, Auth) |
| Deployment | Vercel (frontend), Render (API) |

## Project structure

```
okay-express-international/
├── src/          # React frontend
├── public/       # Static assets
├── server/       # Express API
├── api/          # Serverless API routes
├── index.html
├── vercel.json
└── vite.config.ts
```

## Getting started

**Requirements:** Node.js 18+ and npm. You need a Supabase project and Google OAuth credentials.

```bash
# 1. Clone
git clone https://github.com/abdullahhashmidev/oei-logistics-platform.git
cd oei-logistics-platform

# 2. Install frontend dependencies
npm install

# 3. Install backend dependencies
cd server && npm install && cd ..

# 4. Add environment variables
cp .env.example .env
cp server/.env.example server/.env
# Fill in your Supabase URL, service role key and Google OAuth credentials
```

**Security:** the service role key is server-only. Put it in `server/.env` and never in any `VITE_*` variable or frontend code.

## Running locally

```bash
# Terminal 1: frontend (http://localhost:5173)
npm run dev

# Terminal 2: API
cd server && node index.js
```

## Live demo

Coming soon.

## Author

**Abdullah Hashmi**, AI Automation Engineer and Full-Stack Developer, Karachi, Pakistan

- GitHub: [@abdullahhashmidev](https://github.com/abdullahhashmidev)
- LinkedIn: [Abdullah Hashmi](https://www.linkedin.com/in/abdullah-hashmi-762290280/)
