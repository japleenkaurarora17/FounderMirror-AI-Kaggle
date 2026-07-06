import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Pages
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import AgentWorkspace from "./pages/AgentWorkspace";
import DecisionCoach from "./pages/DecisionCoach";
import DecisionJournal from "./pages/DecisionJournal";
import StartupMemory from "./pages/StartupMemory";
import Settings from "./pages/Settings";

// Layout & UI Shell Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ToastContainer from './components/Toast';


function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem("loggedIn");

  if (!loggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}
// Dashboard layout wrapping navigation shell

function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg-dark text-white font-sans">
      {/* Collapsible/Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-grow overflow-y-auto bg-bg-dark/40 relative">
          {/* Subtle overlay elements for premium dark theme */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10" />
          
          <Outlet />
        </main>
      </div>

      {/* Global state-based Toast notification system */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Landing Page */}
       <Route path="/" element={<Landing />} />
<Route path="/login" element={<Login />} />

        {/* Authenticated Application Shell */}
       
        <Route
  element={
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  }
>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/workspace" element={<AgentWorkspace />} />
  <Route path="/decision" element={<DecisionCoach />} />
  <Route path="/journal" element={<DecisionJournal />} />
  <Route path="/startup" element={<StartupMemory />} />
  <Route path="/settings" element={<Settings />} />
</Route>

        {/* Fallback Redirection */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
