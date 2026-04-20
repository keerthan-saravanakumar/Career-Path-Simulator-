# Career Path Simulator 🚀

A production-level React web application designed to help students simulate realistic career journeys, evaluate difficulties, and find alternate paths before making life-changing decisions.

## 🎯 The Problem
Students often choose careers (like Doctor, Engineer, UPSC) based on societal pressure or superficial understanding without knowing the real journey, the difficulty level, the exact timeline, and the possible alternatives if things don't go as planned. 

This app solves that by using AI to generate a **realistic, data-driven simulation** of any career path, giving students a "try before you buy" experience for their future.

## ✨ Features
- **Authentication:** Secure Signup/Login using Firebase Auth.
- **AI Career Simulation:** Powered by Google Gemini API. Generates exact timelines, exams, daily routines, and brutal realities.
- **"What If I Fail?":** Realistic pivot and fallback options to ensure students are never stuck.
- **Dashboard:** Save and manage past simulations (CRUD operations via Firestore).
- **Insights Analytics:** Visual comparison of saved careers using Recharts to analyze difficulty and exam load.
- **Modern UI:** Built with Tailwind CSS v4, featuring a responsive, dynamic glassmorphism design and smooth Framer Motion animations.

## ⚛️ Tech Stack
- **Frontend:** React 18, Vite
- **Routing:** React Router DOM v6
- **State Management:** Context API (AuthContext, CareerContext)
- **Styling:** Tailwind CSS v4, Lucide React (Icons), Framer Motion
- **Backend/DB:** Firebase (Authentication & Firestore)
- **AI Engine:** Google Gemini API (`@google/generative-ai`)
- **Data Viz:** Recharts

## 🛠️ Setup Instructions

1. **Clone the repository** (or download source).
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   - Rename `.env.example` to `.env`.
   - Add your Firebase Config keys.
   - Add your Google Gemini API key.
4. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📂 Project Structure
- `/src/components` - Reusable UI elements (Navbar, ProtectedRoute)
- `/src/pages` - Main views (Landing, Login, Dashboard, CareerSelection, SimulationResult, Insights)
- `/src/services` - API wrappers (Firebase init, Auth, Firestore CRUD, Gemini prompt)
- `/src/context` - Global state management
- `/src/index.css` - Global styles and Tailwind configuration
