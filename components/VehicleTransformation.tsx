import React, { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Wind, Sparkles, Clock } from 'lucide-react';
import { useConfetti } from './ConfettiEffect';

interface VehicleTransformationProps {
  progress: number; // 0-100
  stage: 'queue' | 'washing' | 'drying' | 'done';
  vehicleImage?: string;
  className?: string;
}

// Bubble particle component
const Bubble: React.FC<{ delay: number; size: number; x: number }> = ({ delay, size, x }) => (
  <motion.div
    className="absolute rounded-full bg-cyan-400/40 backdrop-blur-sm border border-cyan-300/30"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      bottom: 0,
    }}
    initial={{ y: 0, opacity: 0, scale: 0 }}
    animate={{
      y: -200,
      opacity: [0, 0.8, 0],
      scale: [0, 1, 0.5],
    }}
    transition={{
      duration: 3,
      delay,
      repeat: Infinity,
      ease: 'easeOut',
    }}
    aria-hidden="true"
  />
);

// Water drop component
const WaterDrop: React.FC<{ delay: number; x: number }> = ({ delay, x }) => (
  <motion.div
    className="absolute w-2 h-4 bg-gradient-to-b from-cyan-300 to-cyan-500 rounded-full"
    style={{ left: `${x}%`, top: -10 }}
    initial={{ y: -20, opacity: 0 }}
    animate={{
      y: 150,
      opacity: [0, 1, 0],
    }}
    transition={{
      duration: 1,
      delay,
      repeat: Infinity,
      ease: 'easeIn',
    }}
    aria-hidden="true"
  />
);

// Sparkle component
const Sparkle: React.FC<{ delay: number; x: number; y: number }> = ({ delay, x, y }) => (
  <motion.div
    className="absolute"
    style={{ left: `${x}%`, top: `${y}%` }}
    initial={{ scale: 0, opacity: 0, rotate: 0 }}
    animate={{
      scale: [0, 1, 0],
      opacity: [0, 1, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: 2,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
    aria-hidden="true"
  >
    <Sparkles size={16} className="text-amber-400" />
  </motion.div>
);

// Wind line component
const WindLine: React.FC<{ delay: number; y: number }> = ({ delay, y }) => (
  <motion.div
    className="absolute h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full"
    style={{ top: `${y}%`, right: 0, width: '50%' }}
    initial={{ x: 100, opacity: 0 }}
    animate={{
      x: -200,
      opacity: [0, 0.6, 0],
    }}
    transition={{
      duration: 1.5,
      delay,
      repeat: Infinity,
      ease: 'easeOut',
    }}
    aria-hidden="true"
  />
);

// Stage indicator icon
const StageIcon: React.FC<{ stage: VehicleTransformationProps['stage'] }> = ({ stage }) => {
  const icons = {
    queue: <Clock size={20} />,
    washing: <Droplets size={20} />,
    drying: <Wind size={20} />,
    done: <Sparkles size={20} />,
  };

  const colors = {
    queue: 'bg-slate-600 text-slate-400',
    washing: 'bg-cyan-500/20 text-cyan-400',
    drying: 'bg-blue-500/20 text-blue-400',
    done: 'bg-green-500/20 text-green-400',
  };

  return (
    <motion.div
      className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center ${colors[stage]}`}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      key={stage}
    >
      {icons[stage]}
    </motion.div>
  );
};

export const VehicleTransformation: React.FC<VehicleTransformationProps> = ({
  progress,
  stage,
  vehicleImage = '/suv-side.png',
  className = '',
}) => {
  const { starsFalling } = useConfetti();

  // Trigger celebration at 100%
  useEffect(() => {
    if (progress >= 100 && stage === 'done') {
      const timer = setTimeout(() => {
        starsFalling();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, stage, starsFalling]);

  // Generate random particles based on stage
  const particles = useMemo(() => {
    const bubbles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      delay: Math.random() * 2,
      size: 8 + Math.random() * 16,
      x: 10 + Math.random() * 80,
    }));

    const drops = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      delay: Math.random() * 2,
      x: 5 + Math.random() * 90,
    }));

    const sparkles = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      delay: Math.random() * 3,
      x: 10 + Math.random() * 80,
      y: 20 + Math.random() * 60,
    }));

    const windLines = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      delay: i * 0.3,
      y: 20 + i * 15,
    }));

    return { bubbles, drops, sparkles, windLines };
  }, []);

  // Calculate visual effects based on progress
  const dirtOpacity = Math.max(0, 1 - progress / 40); // Dirt fades by 40%
  const cleanShine = Math.min(1, Math.max(0, (progress - 60) / 40)); // Shine appears after 60%
  const vehicleScale = stage === 'done' ? 1.05 : 1;

  return (
    <div
      className={`relative w-full aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 ${className}`}
      role="img"
      aria-label={`Vehículo en proceso de lavado: ${progress}% completado, etapa ${stage}`}
    >
      {/* Background gradient based on stage */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background:
            stage === 'queue'
              ? 'radial-gradient(ellipse at center, rgba(51, 65, 85, 0.3) 0%, transparent 70%)'
              : stage === 'washing'
              ? 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.2) 0%, transparent 70%)'
              : stage === 'drying'
              ? 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.2) 0%, transparent 70%)'
              : 'radial-gradient(ellipse at center, rgba(34, 197, 94, 0.2) 0%, transparent 70%)',
        }}
        transition={{ duration: 0.5 }}
        aria-hidden="true"
      />

      {/* Stage icon */}
      <AnimatePresence mode="wait">
        <StageIcon stage={stage} key={stage} />
      </AnimatePresence>

      {/* Vehicle container */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <motion.div
          className="relative w-full h-full"
          animate={{ scale: vehicleScale }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          {/* Vehicle image */}
          <motion.img
            src={vehicleImage}
            alt="Vehículo"
            className="w-full h-full object-contain relative z-10"
            initial={{ opacity: 0.8 }}
            animate={{
              opacity: 1,
              filter: stage === 'done' ? 'brightness(1.1) contrast(1.05)' : 'brightness(1)',
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Dirt overlay */}
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")',
              mixBlendMode: 'multiply',
            }}
            animate={{ opacity: dirtOpacity * 0.4 }}
            transition={{ duration: 1 }}
            aria-hidden="true"
          />

          {/* Dirty brown overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-amber-900/30 to-stone-700/30 rounded-2xl z-20 pointer-events-none"
            animate={{ opacity: dirtOpacity }}
            transition={{ duration: 1 }}
            aria-hidden="true"
          />

          {/* Clean shine overlay */}
          <motion.div
            className="absolute inset-0 z-30 pointer-events-none overflow-hidden rounded-2xl"
            animate={{ opacity: cleanShine }}
            transition={{ duration: 0.5 }}
            aria-hidden="true"
          >
            {/* Diagonal shine sweep */}
            <motion.div
              className="absolute w-full h-full"
              style={{
                background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.2) 50%, transparent 60%)',
              }}
              animate={{ x: ['0%', '100%'] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
                ease: 'easeInOut',
              }}
            />
          </motion.div>

          {/* Bubbles (washing stage) */}
          <AnimatePresence>
            {stage === 'washing' && (
              <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                {particles.bubbles.map((bubble) => (
                  <Bubble key={bubble.id} {...bubble} />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Water drops (washing stage) */}
          <AnimatePresence>
            {stage === 'washing' && (
              <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                {particles.drops.map((drop) => (
                  <WaterDrop key={drop.id} {...drop} />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Wind lines (drying stage) */}
          <AnimatePresence>
            {stage === 'drying' && (
              <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                {particles.windLines.map((line) => (
                  <WindLine key={line.id} {...line} />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Sparkles (done stage or high progress) */}
          <AnimatePresence>
            {(stage === 'done' || progress >= 75) && (
              <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                {particles.sparkles.map((sparkle) => (
                  <Sparkle key={sparkle.id} {...sparkle} />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Celebration burst at 100% */}
          <AnimatePresence>
            {progress >= 100 && stage === 'done' && (
              <>
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full z-40"
                    style={{
                      background: i % 3 === 0 ? '#22d3ee' : i % 3 === 1 ? '#4ade80' : '#f59e0b',
                      left: '50%',
                      top: '50%',
                    }}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos((i * 30 * Math.PI) / 180) * 100,
                      y: Math.sin((i * 30 * Math.PI) / 180) * 100,
                      scale: [0, 1.5, 0],
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: 1,
                      delay: i * 0.05,
                      ease: 'easeOut',
                    }}
                    aria-hidden="true"
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Floor reflection */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent"
        aria-hidden="true"
      />

      {/* Progress indicator at bottom */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background:
                stage === 'done'
                  ? 'linear-gradient(90deg, #22c55e, #4ade80)'
                  : 'linear-gradient(90deg, #06b6d4, #3b82f6)',
            }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
};

export default VehicleTransformation;
