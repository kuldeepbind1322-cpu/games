import React, { useState, useEffect } from 'react';
import GameLayout from '../components/GameLayout';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

const initialTasks = [
  "Tell one secret crush moment you had on me",
  "Send a cute selfie right now",
  "Do your best romantic pose for 10 seconds",
  "Give me a 30-second back rub",
  "Post a cute picture of us on your story",
  "Let me pick your outfit for our next date",
  "Kiss my hand like a royal subject",
  "Reenact how we first met",
  "Sing the chorus of our favorite song",
  "Give me 3 reasons why you love me",
  "Stare into my eyes until one of us laughs",
  "Pay for the next round of coffee/boba"
];

const FlipCardsGame = () => {
  const [cards, setCards] = useState([]);
  const [flippedIndex, setFlippedIndex] = useState(null);
  const [playerTurn, setPlayerTurn] = useState('');

  // Shuffle and set cards on load
  useEffect(() => {
    shuffleCards();
  }, []);

  const shuffleCards = () => {
    const shuffled = [...initialTasks].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedIndex(null);
  };

  const handleCardClick = (index) => {
    if (flippedIndex === null) {
      setFlippedIndex(index);
    }
  };

  const handlePlayAgainst = () => {
    const turn = Math.random() > 0.5 ? "Your Turn 😈" : "Her Turn 😏";
    setPlayerTurn(turn);
    shuffleCards();
  };

  return (
    <GameLayout 
      title="Flip a Secret" 
      showPlayAgainst={true}
      onPlayAgainst={handlePlayAgainst}
    >
      <div className="flex flex-col items-center w-full">
        {flippedIndex !== null && <Confetti numberOfPieces={150} recycle={false} />}
        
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

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 perspective-1000">
          {cards.map((task, index) => {
            const isFlipped = flippedIndex === index;
            const isOtherFlipped = flippedIndex !== null && flippedIndex !== index;

            return (
              <motion.div
                key={index}
                className={`relative w-full aspect-[3/4] cursor-pointer preserve-3d transition-all duration-500`}
                style={{ 
                  transformStyle: 'preserve-3d',
                  opacity: isOtherFlipped ? 0.6 : 1,
                  scale: isOtherFlipped ? 0.95 : 1
                }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                onClick={() => handleCardClick(index)}
              >
                {/* Front of card (Covered) */}
                <div 
                  className="absolute inset-0 w-full h-full backface-hidden glass-card flex flex-col items-center justify-center bg-gradient-to-br from-love-pink to-love-lavender text-4xl shadow-md hover:shadow-xl transition-shadow"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="animate-pulse-slow">❓</span>
                </div>

                {/* Back of card (Revealed Task) */}
                <div 
                  className="absolute inset-0 w-full h-full backface-hidden glass-card flex flex-col items-center justify-center p-4 text-center bg-white border-2 border-love-coral"
                  style={{ 
                    backfaceVisibility: 'hidden', 
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <span className="text-2xl mb-2">💖</span>
                  <p className="text-sm md:text-base font-bold text-gray-800 break-words">{task}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {flippedIndex !== null && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={shuffleCards}
            className="mt-10 px-8 py-3 bg-white text-love-dark border-2 border-love-dark rounded-full font-bold hover:bg-love-dark hover:text-white transition-colors shadow-sm"
          >
            Reshuffle & Play Again
          </motion.button>
        )}
      </div>
    </GameLayout>
  );
};

export default FlipCardsGame;
