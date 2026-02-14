
import React from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-gray-950 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex items-center justify-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 border-t-2 border-r-2 border-cyan-400 rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
           <span className="font-futuristic text-2xl font-bold text-cyan-400">S</span>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-6 flex flex-col items-center"
      >
        <h2 className="font-futuristic text-lg tracking-[0.2em] text-gray-400 uppercase">
          Initializing Portfolio
        </h2>
        <div className="w-48 h-[2px] bg-gray-800 mt-4 overflow-hidden rounded-full">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full bg-cyan-400"
          />
        </div>
      </motion.div>
    </div>
  );
};
