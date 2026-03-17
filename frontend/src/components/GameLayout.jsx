import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const GameLayout = ({ title, children, showPlayAgainst, onPlayAgainst }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-5xl mx-auto py-8 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-6 px-4 py-3 bg-white/25 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-love-dark font-medium hover:text-love-coral transition-all bg-white/35 px-4 py-2 rounded-full shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <h2 className="text-2xl md:text-3xl font-extrabold text-gradient text-center flex-1 mx-4">{title}</h2>

        <div className="w-[88px]" />
      </div>

      <motion.div 
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full"
      >
        {children}
      </motion.div>

      {showPlayAgainst && (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={onPlayAgainst}
          className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-400 via-love-coral to-love-dark text-white rounded-full font-bold shadow-2xl shadow-purple-400/40"
        >
          🎮 Play Against
        </motion.button>
      )}
    </div>
  );
};

export default GameLayout;
