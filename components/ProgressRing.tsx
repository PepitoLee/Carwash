import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Droplets, Wind, Sparkles } from 'lucide-react';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

interface ProgressRingProps {
  progress: number; // 0-100
  stage: 'queue' | 'washing' | 'drying' | 'done';
  size?: number;
  strokeWidth?: number;
  showPercentage?: boolean;
  showStageIcon?: boolean;
}

const stageConfig = {
  queue: {
    icon: Clock,
    label: 'En espera',
    color: '#94a3b8', // slate-400
    gradient: ['#64748b', '#94a3b8'],
  },
  washing: {
    icon: Droplets,
    label: 'Lavando',
    color: '#22d3ee', // cyan-400
    gradient: ['#0891b2', '#22d3ee'],
  },
  drying: {
    icon: Wind,
    label: 'Secando',
    color: '#3b82f6', // blue-500
    gradient: ['#2563eb', '#60a5fa'],
  },
  done: {
    icon: Sparkles,
    label: 'Completado',
    color: '#4ade80', // green-400
    gradient: ['#22c55e', '#4ade80'],
  },
};

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  stage,
  size = 160,
  strokeWidth = 8,
  showPercentage = true,
  showStageIcon = true,
}) => {
  const [prevStage, setPrevStage] = useState(stage);
  const { displayValue } = useAnimatedCounter(progress, { duration: 800 });

  const config = stageConfig[stage];
  const Icon = config.icon;

  // Ring calculations
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const center = size / 2;

  // Detect stage change for animation
  useEffect(() => {
    if (stage !== prevStage) {
      setPrevStage(stage);
    }
  }, [stage, prevStage]);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Progreso del servicio: ${displayValue}% - ${config.label}`}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-30"
        style={{
          background: `radial-gradient(circle, ${config.color}40, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* SVG Ring */}
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
        aria-hidden="true"
      >
        {/* Gradient definition */}
        <defs>
          <linearGradient id={`progress-gradient-${stage}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={config.gradient[0]} />
            <stop offset="100%" stopColor={config.gradient[1]} />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background ring */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="rgba(51, 65, 85, 0.5)"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress ring */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          stroke={`url(#progress-gradient-${stage})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          filter="url(#glow)"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1],
          }}
          style={{
            strokeDasharray: circumference,
          }}
        />

        {/* Animated dot at the end of progress */}
        {progress > 0 && progress < 100 && (
          <motion.circle
            cx={center}
            cy={center - radius}
            r={strokeWidth / 2 + 2}
            fill={config.color}
            filter="url(#glow)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: [1, 1.2, 1],
            }}
            transition={{
              opacity: { duration: 0.3 },
              scale: { duration: 1, repeat: Infinity },
            }}
            style={{
              transformOrigin: `${center}px ${center}px`,
              transform: `rotate(${(progress / 100) * 360}deg)`,
            }}
          />
        )}
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Stage icon */}
        <AnimatePresence mode="wait">
          {showStageIcon && (
            <motion.div
              key={stage}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 15,
              }}
              className="mb-1"
            >
              <Icon
                size={28}
                style={{ color: config.color }}
                aria-hidden="true"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Percentage */}
        {showPercentage && (
          <motion.div
            className="text-3xl font-black text-white tabular-nums"
            key={displayValue}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {displayValue}
            <span className="text-lg text-slate-400">%</span>
          </motion.div>
        )}

        {/* Stage label */}
        <motion.span
          className="text-xs font-bold uppercase tracking-wider mt-1"
          style={{ color: config.color }}
          key={stage}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {config.label}
        </motion.span>
      </div>

      {/* Celebration effect for 100% */}
      <AnimatePresence>
        {progress >= 100 && stage === 'done' && (
          <>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: i % 2 === 0 ? '#4ade80' : '#22d3ee',
                  top: '50%',
                  left: '50%',
                }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: Math.cos((i * 45 * Math.PI) / 180) * 60,
                  y: Math.sin((i * 45 * Math.PI) / 180) * 60,
                  scale: [0, 1, 0],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.05,
                  ease: 'easeOut',
                }}
                aria-hidden="true"
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProgressRing;
