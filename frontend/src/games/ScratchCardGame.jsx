import React, { useRef, useEffect, useState } from 'react';
import GameLayout from '../components/GameLayout';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import axios from 'axios';

const ScratchCardGame = () => {
  const canvasRef = useRef(null);
  const [isScratched, setIsScratched] = useState(false);
  const [task, setTask] = useState('Loading...');
  const [playerTurn, setPlayerTurn] = useState('');

  const fetchTask = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/random-task');
      setTask(res.data.task);
    } catch (err) {
      setTask('Give your partner a 30 second hug'); // Fallback
    }
  };

  useEffect(() => {
    fetchTask();
    initCanvas();
  }, []);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions
    canvas.width = 300;
    canvas.height = 300;
    
    // Fill with glitter texture or color
    ctx.fillStyle = '#ff9a9e'; // Base color
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add "Scratch Me" text
    ctx.font = '30px font-sans font-bold';
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch Me! ✨', canvas.width / 2, canvas.height / 2);
    
    // Reset state
    setIsScratched(false);
  };

  const handleScratch = (e) => {
    if (isScratched) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Handle both mouse and touch events
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
    
    checkScratched(ctx, canvas);
  };

  const checkScratched = (ctx, canvas) => {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixelData = imageData.data;
    let transparentPixels = 0;
    const totalPixels = pixelData.length / 4;
    
    for (let i = 3; i < pixelData.length; i += 4) {
      if (pixelData[i] === 0) transparentPixels++;
    }
    
    // If > 40% is scratched, reveal all
    if (transparentPixels / totalPixels > 0.4) {
      setIsScratched(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handlePlayAgainst = () => {
    const turn = Math.random() > 0.5 ? "Your Turn 😈" : "Her Turn 😏";
    setPlayerTurn(turn);
    initCanvas();
    fetchTask();
  };

  return (
    <GameLayout 
      title="Scratch & Reveal" 
      showPlayAgainst={true}
      onPlayAgainst={handlePlayAgainst}
    >
      <div className="flex flex-col items-center">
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

        <div className="relative w-[300px] h-[300px] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
          <AnimatePresence>
            {isScratched && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-white p-6 text-center"
              >
                <Confetti 
                  numberOfPieces={200} 
                  recycle={false} 
                  width={300} 
                  height={300} 
                  colors={['#ff9a9e', '#ffd1dc', '#ff5e62']} 
                />
                <span className="text-4xl mb-4">💖</span>
                <p className="text-xl font-bold text-gray-800">{task}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <canvas
            ref={canvasRef}
            onMouseMove={(e) => e.buttons === 1 && handleScratch(e)}
            onTouchMove={handleScratch}
            className={`absolute inset-0 cursor-crosshair z-10 transition-opacity duration-500 ${isScratched ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          />
        </div>
      </div>
    </GameLayout>
  );
};

export default ScratchCardGame;
