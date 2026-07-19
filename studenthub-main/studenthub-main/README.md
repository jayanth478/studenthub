# StudentHub - Premium Academic Management Platform

StudentHub is a modern, full-stack academic platform featuring a custom dark dashboard, notes repository, Jarvis AI assistant, Pomodoro study timer, ATS resume analyzer, and personalized profiles.

## Architecture

This project consists of two main parts:
1. **Backend**: Express API server interacting with MongoDB, parsing resume PDFs via `pdf-parse`, and integrating with Gemini AI for chatbot and resume evaluation.
2. **Frontend**: Vite-powered React single page application styled with Tailwind CSS and Lucide icons.

## Prerequisites

- **Node.js** (v18+)
- **MongoDB** (running locally or a cloud database connection string)
- **Google Gemini API Key** (for chatbot & resume matching)

## Getting Started

1. Clone or download this project.
2. Configure environment variables (see below).
3. Install all dependencies:
   ```bash
   npm run install-all
   ```
4. Start both frontend and backend development servers:
   ```bash
   npm run dev
   ```

## Configuration

### Backend Setup

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studenthub
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_google_gemini_api_key
```

### Frontend Setup

Create a `.env` file in the `frontend/` directory (optional - defaults to proxying to `http://localhost:5000`):
```env
VITE_API_URL=http://localhost:5000
```

## Running Individually

If you prefer to run services in separate terminals:

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```
