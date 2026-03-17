import React, { useState, useEffect } from 'react';
import GameLayout from '../components/GameLayout';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import axios from 'axios';

const SEGMENTS = 8;
const colors = [
  '#ff9a9e', '#ffd1dc', '#ff5e62', '#e2d1f9', 
  '#fdfbfb', '#fbc2eb', '#a18cd1', '#ffc3a0'
];

const LoveRoulette = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState(null);
  const [playerTurn, setPlayerTurn] = useState('');
  const [dareTemp, setDareTemp] = useState('Loading dare...');

  const fetchDare = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/random-dare');
      setDareTemp(res.data.dare);
    } catch (err) {
      setDareTemp("Give a 1-minute massage.");
    }
  };

  useEffect(() => {
    fetchDare();
  }, []);

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);

    // Calculate rotation: 5-10 extra full spins + random degrees
    const extraSpins = Math.floor(Math.random() * 5) + 5;
    const randomDegree = Math.floor(Math.random() * 360);
    const newRotation = rotation + (extraSpins * 360) + randomDegree;
    
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setResult(dareTemp);
      fetchDare(); // Pre-fetch next dare
    }, 4000); // Wait for CSS transition
  };

  const handlePlayAgainst = () => {
    const turn = Math.random() > 0.5 ? "Your Turn 😈" : "Her Turn 😏";
    setPlayerTurn(turn);
    fetchDare();
    setResult(null);
  };

  // SVG pie chart creation for wheel
  const createWheelSegments = () => {
    const segments = [];
    const anglePerSegment = 360 / SEGMENTS;
    
    for (let i = 0; i < SEGMENTS; i++) {
      const startAngle = i * anglePerSegment;
      const endAngle = (i + 1) * anglePerSegment;
      
      // Calculate SVG arc path (approximate for circle segments)
      // Path math omitted for simplicity; we'll use CSS conic-gradient instead for perfection
    }
    return segments;
  };

  return (
    <GameLayout 
      title="Love Roulette" 
      showPlayAgainst={true}
      onPlayAgainst={handlePlayAgainst}
    >
      <div className="flex flex-col items-center">
        {result && <Confetti numberOfPieces={200} recycle={false} />}
        
        {playerTurn && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            key={playerTurn}
            className="mb-8 px-6 py-2 bg-gradient-to-r from-love-coral to-love-pink text-white rounded-full font-bold shadow-md"
          >
            {playerTurn}
          </motion.div>
        )}

        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mb-12 flex items-center justify-center">
          {/* Pointer/Marker */}
          <div className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[15px] border-r-[15px] border-t-[30px] border-transparent border-t-love-dark z-20" />
          
          {/* The Wheel */}
          <motion.div 
            className="w-full h-full rounded-full border-8 border-white shadow-2xl overflow-hidden relative"
            animate={{ rotate: rotation }}
            transition={{ duration: 4, type: "tween", ease: [0.2, 0.8, 0.2, 1] }}
            style={{
              background: `conic-gradient(
                ${colors[0]} 0% 12.5%, 
                ${colors[1]} 12.5% 25%, 
                ${colors[2]} 25% 37.5%, 
                ${colors[3]} 37.5% 50%, 
                ${colors[4]} 50% 62.5%, 
                ${colors[5]} 62.5% 75%, 
                ${colors[6]} 75% 87.5%, 
                ${colors[7]} 87.5% 100%
              )`
            }}
          >
            {/* Inner Decoration */}
            <div className="absolute inset-4 rounded-full border-4 border-white/50 border-dashed" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center shadow-md z-10">
              <span className="text-xl">❤️</span>
            </div>
            
            {/* Draw lines to separate sections mentally */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div 
                key={i} 
                className="absolute top-1/2 left-1/2 w-[50%] h-[2px] bg-white origin-left"
                style={{ transform: `rotate(${i * 45}deg)` }}
              />
            ))}
          </motion.div>
        </div>

        {!isSpinning && !result && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={spinWheel}
            className="px-10 py-4 bg-love-dark text-white rounded-full font-bold text-xl shadow-lg shadow-love-dark/40"
          >
            SPIN THE WHEEL
          </motion.button>
        )}

        {result && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring" }}
            className="glass-card p-8 mt-4 text-center border-l-4 border-l-love-dark"
          >
            <h3 className="text-xl font-bold text-gray-500 mb-2">Your Challenge is:</h3>
            <p className="text-2xl font-bold text-love-dark">{result}</p>
            <button 
              onClick={() => { setResult(null); spinWheel(); }}
              className="mt-6 text-sm text-gray-500 underline hover:text-love-coral"
            >
              Spin Again
            </button>
          </motion.div>
        )}
      </div>
    </GameLayout>
  );
};

export default LoveRoulette;
