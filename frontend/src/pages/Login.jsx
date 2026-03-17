import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

const Login = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === '030205') {
      setError(false);
      setSuccess(true);
      setTimeout(() => {
        onLogin();
      }, 3000); // 3 seconds of confetti before redirect
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPassword('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md p-8 glass-card">
      {success && <Confetti numberOfPieces={300} recycle={false} colors={['#ff9a9e', '#ffd1dc', '#ff5e62', '#ffffff']} />}
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <span className="text-6xl mb-6 block text-center animate-wiggle">💌</span>
      </motion.div>

      <h1 className="text-3xl font-bold mb-2 text-gradient text-center">Hello My Love</h1>
      <p className="text-gray-600 mb-8 text-center text-sm">Enter our special date to unlock...</p>

      <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
        <motion.div 
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full"
        >
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full text-center tracking-widest text-2xl p-4 rounded-xl border-2 bg-white/50 focus:outline-none transition-colors ${
              error ? 'border-red-400 focus:border-red-500' : 'border-love-pink focus:border-love-coral'
            }`}
            placeholder="DDMMYY"
            maxLength={6}
          />
        </motion.div>

        {error && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 mt-4 text-sm font-medium"
          >
            Wrong password… are you really my love? 😏
          </motion.p>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="mt-8 px-8 py-3 bg-gradient-to-r from-love-coral to-love-dark text-white rounded-full font-bold shadow-lg shadow-love-coral/30 hover:shadow-love-coral/50 transition-shadow"
        >
          {success ? 'Loading Surprises...' : 'Unlock My Heart'}
        </motion.button>
      </form>
    </div>
  );
};

export default Login;
