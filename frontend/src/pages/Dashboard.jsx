import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Sparkles, RefreshCw, Layers, Zap, Gift, Image } from 'lucide-react';

const games = [
  { id: 'scratch', title: 'Scratch & Reveal', icon: <Sparkles className="w-8 h-8 text-love-coral" />, bg: 'bg-white/60' },
  { id: 'roulette', title: 'Love Roulette', icon: <RefreshCw className="w-8 h-8 text-love-dark" />, bg: 'bg-white/60' },
  { id: 'flip', title: 'Flip a Secret', icon: <Layers className="w-8 h-8 text-love-pink" />, bg: 'bg-white/60' },
  { id: 'naughty', title: 'Naughty Dares', icon: <Zap className="w-8 h-8 text-yellow-500" />, bg: 'bg-white/60' },
  { id: 'match', title: 'Memory Match', icon: <Heart className="w-8 h-8 text-red-500" />, bg: 'bg-white/60' },
  { id: 'surprise', title: 'Surprise Generator', icon: <Gift className="w-8 h-8 text-purple-500" />, bg: 'bg-white/60' }
];

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-5xl mx-auto py-10 px-4">
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12 relative"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gradient mb-4">
          Our Little Secret Place
        </h1>
        <p className="text-gray-600 text-lg">Pick a game to play together ❤️</p>
        
        {/* Floating Hearts Decoration */}
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute -top-6 -left-4 text-3xl opacity-50"
        >
          💖
        </motion.div>
        <motion.div 
          animate={{ y: [0, -30, 0] }} 
          transition={{ repeat: Infinity, duration: 4, delay: 1 }}
          className="absolute -top-10 -right-4 text-4xl opacity-50"
        >
          ✨
        </motion.div>
      </motion.div>

      {/* Upload Memory Button */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center mb-12"
      >
        <button 
          onClick={() => navigate('/upload')}
          className="flex items-center gap-2 px-6 py-3 bg-white/50 backdrop-blur-md border border-love-pink rounded-full text-love-dark font-semibold shadow-sm hover:shadow-md hover:scale-105 transition-all"
        >
          <Image className="w-5 h-5" />
          Upload a Memory 📸
        </button>
      </motion.div>

      {/* Grid of Games */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            onClick={() => navigate(`/${game.id}`)}
            className={`glass-card p-8 cursor-pointer flex flex-col items-center justify-center text-center gap-4 hover:border-love-coral transition-colors relative overflow-hidden group`}
          >
            {/* Background Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-love-pink/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="p-4 rounded-full bg-white shadow-sm group-hover:shadow-md transition-shadow relative z-10">
              {game.icon}
            </div>
            <h2 className="text-xl font-bold text-gray-800 relative z-10">{game.title}</h2>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
