import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Droplets, Sparkles, Wind } from 'lucide-react';

interface LoadingOverlayProps {
  isLoading: boolean;
  variant?: 'fullscreen' | 'inline' | 'card';
  messages?: string[];
  showProgress?: boolean;
}

// Loading messages related to car wash
const defaultMessages = [
  'Preparando tu servicio...',
  'Buscando horarios disponibles...',
  'Cargando especialistas...',
  'Sincronizando datos...',
  'Casi listo...',
];

// Car silhouette loader
const CarLoader: React.FC = () => (
  <div className="relative w-24 h-16">
    {/* Car body outline */}
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0.3 }}
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <svg viewBox="0 0 100 50" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="carGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <path
          d="M15,35 L15,25 L25,25 L35,15 L70,15 L80,25 L90,25 L90,35 L80,35 C80,40 75,45 70,45 C65,45 60,40 60,35 L40,35 C40,40 35,45 30,45 C25,45 20,40 20,35 L15,35 Z"
          fill="none"
          stroke="url(#carGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Wheels */}
        <circle cx="30" cy="35" r="6" fill="none" stroke="url(#carGradient)" strokeWidth="2" />
        <circle cx="70" cy="35" r="6" fill="none" stroke="url(#carGradient)" strokeWidth="2" />
      </svg>
    </motion.div>

    {/* Shimmer effect */}
    <motion.div
      className="absolute inset-0 overflow-hidden rounded-lg"
      initial={{ x: '-100%' }}
      animate={{ x: '200%' }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    >
      <div
        className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
        aria-hidden="true"
      />
    </motion.div>
  </div>
);

// Bubbles animation
const BubblesLoader: React.FC = () => (
  <div className="flex gap-2">
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        className="w-3 h-3 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500"
        initial={{ y: 0, scale: 1, opacity: 0.5 }}
        animate={{
          y: [-5, 5, -5],
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          delay: i * 0.15,
          ease: 'easeInOut',
        }}
        aria-hidden="true"
      />
    ))}
  </div>
);

// Stage icons animation
const StageIcons: React.FC = () => {
  const icons = [
    { Icon: Car, color: 'text-slate-400' },
    { Icon: Droplets, color: 'text-cyan-400' },
    { Icon: Wind, color: 'text-blue-400' },
    { Icon: Sparkles, color: 'text-green-400' },
  ];

  return (
    <div className="flex gap-4">
      {icons.map(({ Icon, color }, i) => (
        <motion.div
          key={i}
          className={`${color}`}
          initial={{ opacity: 0.3, scale: 0.8 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          <Icon size={24} />
        </motion.div>
      ))}
    </div>
  );
};

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  isLoading,
  variant = 'fullscreen',
  messages = defaultMessages,
  showProgress = true,
}) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Rotate messages
  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isLoading, messages.length]);

  // Simulate progress
  useEffect(() => {
    if (!isLoading || !showProgress) return;

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 10;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isLoading, showProgress]);

  const containerClasses = {
    fullscreen: 'fixed inset-0 z-[200] bg-slate-950/95 backdrop-blur-md',
    inline: 'w-full py-12',
    card: 'absolute inset-0 bg-slate-900/90 backdrop-blur-sm rounded-2xl',
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={`${containerClasses[variant]} flex flex-col items-center justify-center`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="status"
          aria-live="polite"
          aria-label="Cargando"
        >
          {/* Car loader */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <CarLoader />
          </motion.div>

          {/* Stage icons */}
          <motion.div
            className="mt-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <StageIcons />
          </motion.div>

          {/* Bubbles */}
          <motion.div
            className="mt-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <BubblesLoader />
          </motion.div>

          {/* Message */}
          <div className="h-6 mt-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={messageIndex}
                className="text-sm text-slate-400 font-medium text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {messages[messageIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          {showProgress && variant === 'fullscreen' && (
            <motion.div
              className="w-48 h-1 bg-slate-800 rounded-full mt-4 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          )}

          <span className="sr-only">{messages[messageIndex]}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingOverlay;
