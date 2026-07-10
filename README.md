# Okay Express International (OEI) 🚀

### A modern, full-stack logistics & courier management platform

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

## 📋 Overview
OEI is a full-stack logistics and courier management web application featuring real-time shipment tracking, an AI-powered chat assistant, an analytics dashboard, and Google OAuth authentication — built to demonstrate production-grade frontend/backend architecture.

## ✨ Features
- 🌍 Global shipment tracking with live status updates
- 🤖 AI-powered customer support chat widget
- 📊 Analytics dashboard with real-time data visualization
- 🔐 Secure authentication (Google OAuth + Supabase Auth)
- 📱 Fully responsive, modern UI with Tailwind CSS v4
- ⚡ Fast, type-safe frontend built with React + TypeScript + Vite
- 🗄️ RESTful API backend with Express + Supabase (PostgreSQL)

## 🛠️ Tech Stack
**Frontend:** React, TypeScript, Vite, Tailwind CSS v4, Framer Motion  
**Backend:** Node.js, Express  
**Database/Auth:** Supabase (PostgreSQL, Auth)  
**Deployment:** Vercel (frontend), Render (API)

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation
```bash
# Clone the repository
git clone <repo-url>
cd okay-express-internation

# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..
```

### Environment Setup
Copy the example env files and add your credentials:
```bash
cp .env.example .env
cp server/.env.example server/.env
```
Fill in your Supabase URL, Service Role Key, and Google OAuth credentials.

### Run Locally
```bash
# Terminal 1 — Frontend
npm run dev

# Terminal 2 — Backend API
cd server && node index.js
```
Visit `http://localhost:5173`

## 🌐 Live Demo
[Live URL will go here once deployed]

## 👨‍💻 Author
**Abdullah Hashmi**  
AI Automation Engineer | Full-Stack Developer
- GitHub: [@abdullahhashmidev](https://github.com/abdullahhashmidev)
- LinkedIn: [Abdullah Hashmi](your-linkedin-url)

## 📄 License
This project is licensed under the MIT License.
