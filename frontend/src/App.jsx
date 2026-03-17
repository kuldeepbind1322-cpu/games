import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ScratchCardGame from './games/ScratchCardGame';
import LoveRoulette from './games/LoveRoulette';
import FlipCardsGame from './games/FlipCardsGame';
import DareGenerator from './games/DareGenerator';
import MemoryMatch from './games/MemoryMatch';
import UploadMemory from './components/UploadMemory';

const pageTransition = {
  initial: { opacity: 0, y: 15, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -15, scale: 0.98 },
  transition: { duration: 0.32, ease: 'easeOut' }
};

function AppRoutes({ isAuthenticated, onLogin }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location.pathname} {...pageTransition} className="w-full h-full flex items-center justify-center">
        <Routes location={location}>
          <Route 
            path="/" 
            element={!isAuthenticated ? <Login onLogin={onLogin} /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} 
          />
          <Route path="/scratch" element={isAuthenticated ? <ScratchCardGame /> : <Navigate to="/" />} />
          <Route path="/roulette" element={isAuthenticated ? <LoveRoulette /> : <Navigate to="/" />} />
          <Route path="/flip" element={isAuthenticated ? <FlipCardsGame /> : <Navigate to="/" />} />
          <Route path="/naughty" element={isAuthenticated ? <DareGenerator mode="naughty" /> : <Navigate to="/" />} />
          <Route path="/match" element={isAuthenticated ? <MemoryMatch /> : <Navigate to="/" />} />
          <Route path="/upload" element={isAuthenticated ? <UploadMemory /> : <Navigate to="/" />} />
          <Route path="/surprise" element={isAuthenticated ? <DareGenerator mode="surprise" /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8">
        {/* Animated Background Elements */}
        <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-70 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_55%),radial-gradient(circle_at_80%_25%,rgba(255,173,191,0.25),transparent_45%),linear-gradient(120deg,#fff0f5,#ffeffa)]"></div>
        <div className="absolute inset-0 pointer-events-none blurred-float"></div>

        <AppRoutes isAuthenticated={isAuthenticated} onLogin={() => setIsAuthenticated(true)} />
      </div>
    </Router>
  );
}

export default App;
