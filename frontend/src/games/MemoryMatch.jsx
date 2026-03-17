import React, { useState, useEffect } from 'react';
import GameLayout from '../components/GameLayout';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

const cardItems = ['💖', '🥰', '💍', '💌', '🌹', '🍓'];

const MemoryMatch = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffledCards = [...cardItems, ...cardItems]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({ id: index, item }));
    
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setDisabled(false);
  };

  const handleCardClick = (index) => {
    if (disabled || flipped.includes(index) || solved.includes(index)) return;

    setFlipped([...flipped, index]);

    if (flipped.length === 1) {
      setDisabled(true);
      setMoves(m => m + 1);
      
      const firstIndex = flipped[0];
      const secondIndex = index;

      if (cards[firstIndex].item === cards[secondIndex].item) {
        setSolved([...solved, firstIndex, secondIndex]);
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const isGameOver = solved.length === cards.length && cards.length > 0;

  return (
    <GameLayout title="Memory Match">
      <div className="flex flex-col items-center">
        {isGameOver && <Confetti numberOfPieces={200} recycle={false} />}
        
        <div className="mb-6 flex gap-8 text-love-dark font-bold bg-white/50 px-6 py-2 rounded-full shadow-sm">
          <span>Moves: {moves}</span>
          <span>Matches: {solved.length / 2} / {cardItems.length}</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 w-full max-w-md perspective-1000">
          {cards.map((card, index) => {
            const isFlipped = flipped.includes(index) || solved.includes(index);
            
            return (
              <motion.div
                key={card.id}
                className="relative aspect-square cursor-pointer preserve-3d"
                onClick={() => handleCardClick(index)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front (Hidden) */}
                <div 
                  className="absolute inset-0 backface-hidden glass-card bg-gradient-to-br from-love-pink to-love-lavender flex items-center justify-center text-3xl shadow-sm hover:shadow-md transition-shadow"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="opacity-50">?</span>
                </div>
                
                {/* Back (Revealed) */}
                <div 
                  className={`absolute inset-0 backface-hidden glass-card flex items-center justify-center text-4xl shadow-inner
                    ${solved.includes(index) ? 'bg-love-cream border-2 border-love-coral' : 'bg-white'}
                  `}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  {card.item}
                </div>
              </motion.div>
            );
          })}
        </div>

        {isGameOver && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-8 flex flex-col items-center glass-card p-6 border-2 border-love-coral text-center"
          >
            <h3 className="text-2xl font-bold text-gradient mb-2">You did it! 🥰</h3>
            <p className="text-gray-600 mb-4">Completed in {moves} moves.</p>
            <p className="text-sm font-medium text-love-dark mb-6">Here's your reward: One free passionate kiss!</p>
            <button
              onClick={initializeGame}
              className="px-6 py-2 bg-gradient-to-r from-love-dark to-love-coral text-white rounded-full font-bold shadow-md hover:scale-105 transition-transform"
            >
              Play Again
            </button>
          </motion.div>
        )}
      </div>
    </GameLayout>
  );
};

export default MemoryMatch;
