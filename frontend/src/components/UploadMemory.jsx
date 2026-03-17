import React, { useState, useEffect } from 'react';
import GameLayout from '../components/GameLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, CheckCircle, Image as ImageIcon, Trash2 } from 'lucide-react';
import axios from 'axios';
import Confetti from 'react-confetti';

const UploadMemory = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [memories, setMemories] = useState([]);

  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/memories');
      setMemories(res.data.memories);
    } catch (err) {
      console.error("Could not fetch memories:", err);
    }
  };

  const handleDeleteMemory = async (url) => {
    try {
      // Extract filename from the URL (e.g. http://localhost:5001/uploads/12345.jpg)
      const filename = url.substring(url.lastIndexOf('/') + 1);
      await axios.delete(`http://localhost:5001/api/memories/${filename}`);
      fetchMemories(); // Refresh the gallery
    } catch (err) {
      console.error("Failed to delete memory:", err);
      alert("Couldn't delete the memory. 😢");
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setSuccess(false);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append('memory', file);

    try {
      await axios.post('http://localhost:5001/api/upload', formData);
      setIsLoading(false);
      setSuccess(true);
      fetchMemories(); // Refresh the gallery
      setTimeout(() => {
        setFile(null);
        setPreview(null);
        setSuccess(false);
      }, 5000); // Reset after 5s
    } catch (err) {
      console.error(err);
      setIsLoading(false);
      alert('Oops, failed to upload our memory. 😢');
    }
  };

  return (
    <GameLayout title="Add a Memory">
      <div className="flex flex-col items-center w-full max-w-md mx-auto">
        <p className="text-center text-gray-600 mb-8 font-medium">
          Upload our favorite pictures to be surprised with them in our games!
        </p>

        {success && <Confetti numberOfPieces={200} recycle={false} />}

        <div className="w-full glass-card border-4 border-dashed border-love-pink p-8 mb-8 text-center relative hover:bg-love-pink/10 transition-colors">
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          
          <AnimatePresence mode="wait">
            {preview ? (
              <motion.div 
                key="preview"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center"
              >
                <div className="w-48 h-48 rounded-xl overflow-hidden mb-4 shadow-lg border-2 border-love-coral">
                  <img src={preview} alt="Memory Preview" className="w-full h-full object-cover" />
                </div>
                <span className="text-sm text-gray-500 font-medium break-words px-4">
                  {file.name}
                </span>
                <span className="text-love-dark text-xs mt-2 underline z-20 relative px-4 py-1 hover:bg-white rounded cursor-pointer" onClick={(e) => {
                  e.stopPropagation(); 
                  setFile(null); 
                  setPreview(null);
                }}>
                  Change Image
                </span>
              </motion.div>
            ) : (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4 py-8"
              >
                <div className="p-4 bg-love-lavender rounded-full text-love-dark">
                  <UploadCloud className="w-10 h-10" />
                </div>
                <div className="font-bold text-gray-700">Tap to upload a photo</div>
                <div className="text-sm text-gray-500">PNG, JPG up to 10MB</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {preview && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleUpload}
            disabled={isLoading || success}
            className={`w-full py-4 rounded-full font-bold text-lg shadow-lg text-white flex justify-center items-center gap-2 transition-all
              ${success 
                ? 'bg-green-500 shadow-green-500/40' 
                : isLoading 
                  ? 'bg-gray-400 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-love-dark to-love-coral shadow-love-dark/40 hover:shadow-love-dark/60'
              }`}
          >
            {success ? (
              <>
                <CheckCircle className="w-6 h-6" /> Memory Saved! 💖
              </>
            ) : isLoading ? (
              'Uploading Love...'
            ) : (
              <>
                <ImageIcon className="w-6 h-6" /> Save to our Gallery
              </>
            )}
          </motion.button>
        )}
      </div>

      {/* Album Gallery Section */}
      {memories.length > 0 && (
        <div className="w-full mt-16 pt-10 border-t border-love-pink/50 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-gradient mb-8 text-center flex items-center gap-3">
            <ImageIcon className="w-8 h-8 text-love-coral" />
            Our Memory Album
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full px-4">
            {memories.map((url, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2, zIndex: 10 }}
                className="bg-white p-3 pb-8 shadow-md rounded-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer relative group"
                style={{
                  transform: `rotate(${Math.random() * 6 - 3}deg)` // slight irregular polaroid rotations
                }}
              >
                <div className="aspect-square w-full overflow-hidden bg-gray-100 rounded-sm">
                  <img src={url} alt={`Memory ${index + 1}`} className="w-full h-full object-cover" />
                </div>
                
                {/* Delete Button (Visible on Hover inside the group) */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteMemory(url);
                  }}
                  className="absolute bottom-16 right-4 p-2 bg-white/80 backdrop-blur-md rounded-full text-red-500 shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:text-red-600"
                  aria-label="Delete Memory"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Optional decorative tape */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-4 bg-white/40 backdrop-blur-sm shadow-sm rotate-[-10deg]"></div>
                <div className="mt-3 text-center text-love-dark/50 text-xl font-serif">❤️</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </GameLayout>
  );
};

export default UploadMemory;
