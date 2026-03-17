import React, { useState } from 'react';
import GameLayout from '../components/GameLayout';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Confetti from 'react-confetti';

const DareGenerator = ({ mode = 'naughty' }) => {
  const [idea, setIdea] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [playerTurn, setPlayerTurn] = useState('');

  const isSurprise = mode === 'surprise';
  const title = isSurprise ? 'Surprise Generator' : 'Naughty Ideas & Dares';
  const buttonLabel = isSurprise ? 'Reveal a Big Surprise' : 'Give us something fun 😈';

  const fetchIdea = async () => {
    try {
      if (isSurprise) {
        const next = Math.random() > 0.5 ? '/api/random-dare' : '/api/random-love-idea';
        const res = await axios.get(`http://localhost:5001${next}`);
        return res.data.dare || res.data.idea || 'Surprise your partner with a loving smile';
      }
      const res = await axios.get('http://localhost:5001/api/random-dare');
      return res.data.dare || 'Do something cheeky right now!';
    } catch (err) {
      if (isSurprise) {
        return 'Spend 5 minutes whispering a secret compliment to each other.';
      }
      return 'Try an impromptu slow dance in the kitchen.';
    }
  };

  const typeText = (text) => {
    setDisplayedText('');
    let idx = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(idx));
      idx += 1;
      if (idx >= text.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 35);
  };

  const handleGenerate = async () => {
    if (isTyping) return;
    setIdea('');
    setDisplayedText('');
    setIsTyping(true);

    const generated = await fetchIdea();
    setIdea(generated);
    typeText(generated);
  };

  const handlePlayAgainst = () => {
    const turn = Math.random() > 0.5 ? "Your idea to do" : "Partner's surprise move";
    setPlayerTurn(`${turn} ${isSurprise ? '😲' : '😈'}`);
    handleGenerate();
  };

  return (
    <GameLayout 
      title={title} 
      showPlayAgainst={true}
      onPlayAgainst={handlePlayAgainst}
    >
      <div className="flex flex-col items-center w-full max-w-lg mx-auto">
        {!isTyping && displayedText && <Confetti numberOfPieces={120} recycle={false} />}

        {playerTurn && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mb-6 px-5 py-2 bg-gradient-to-r from-[#ff8fb6] via-[#ffb2d3] to-[#ffd4e4] text-love-dark font-bold rounded-full shadow-lg"
          >
            {playerTurn}
          </motion.div>
        )}

        <div className="w-full glass-card p-8 md:p-12 min-h-[260px] flex flex-col items-center justify-center text-center relative overflow-hidden border border-white/40 shadow-[0_20px_60px_rgba(255,154,158,0.25)]">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_40%),radial-gradient(circle_at_70%_80%,rgba(255,185,205,0.25),transparent_30%)]"></div>
          <div className="absolute top-3 left-3 text-4xl opacity-20">❝</div>
          <div className="absolute bottom-3 right-3 text-4xl opacity-20">❞</div>

          <AnimatePresence mode="wait">
            {displayedText ? (
              <motion.p
                key="text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="relative z-10 text-2xl md:text-3xl font-extrabold text-love-dark leading-relaxed"
              >
                {displayedText}
                {isTyping && <span className="animate-pulse">|</span>}
              </motion.p>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="text-gray-500 text-lg italic flex flex-col items-center gap-3"
              >
                <span className="text-5xl">✨</span>
                {isSurprise ? 'Tap for a love surprise.' : 'Tap for a naughty dare.'}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleGenerate}
          disabled={isTyping}
          className={`mt-10 px-8 py-4 rounded-full font-extrabold text-lg text-white shadow-xl transition-all ${isTyping ? 'bg-gray-300 cursor-not-allowed' : 'bg-gradient-to-r from-love-dark to-love-coral hover:brightness-110'}`}
        >
          {isTyping ? 'Cooking love...' : buttonLabel}
        </motion.button>
      </div>
    </GameLayout>
  );
};

export default DareGenerator;
