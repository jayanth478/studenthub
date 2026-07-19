import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Notes from './pages/Notes';
import Tasks from './pages/Tasks';
import Jarvis from './pages/Jarvis';
import Pomodoro from './pages/Pomodoro';
import Resume from './pages/Resume';
import Profile from './pages/Profile';
import MockPage from './pages/MockPage';

function App() {
  const { user } = useAuth();

  return (
    <div className="flex bg-darkBg text-zinc-300 min-h-screen">
      {/* Sidebar is only visible if the user is authenticated */}
      {user && <Sidebar />}

      {/* Main Panel Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden relative">
        <Routes>
          {/* Public Access */}
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />

          {/* Secure Routes */}
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
          <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
          <Route path="/pomodoro" element={<ProtectedRoute><Pomodoro /></ProtectedRoute>} />
          <Route path="/jarvis" element={<ProtectedRoute><Jarvis /></ProtectedRoute>} />
          <Route path="/resume" element={<ProtectedRoute><Resume /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Mock Pages for Sidebar Completeness */}
          <Route path="/resources" element={<ProtectedRoute><MockPage title="Resources" /></ProtectedRoute>} />
          <Route path="/planner" element={<ProtectedRoute><MockPage title="Study Planner" /></ProtectedRoute>} />
          <Route path="/flashcards" element={<ProtectedRoute><MockPage title="Flashcards" /></ProtectedRoute>} />
          <Route path="/quiz" element={<ProtectedRoute><MockPage title="Quiz Arena" /></ProtectedRoute>} />

          {/* Catch-all Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
