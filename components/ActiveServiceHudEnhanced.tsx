import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Droplets, Wind, Sparkles, Clock, Bell } from 'lucide-react';
import { ProgressRing } from './ProgressRing';
import { VehicleTransformation } from './VehicleTransformation';
import { useConfetti } from './ConfettiEffect';
import { useHapticFeedback } from '../hooks/useHapticFeedback';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

interface ActiveServiceHudEnhancedProps {
  onComplete: () => void;
  vehicleImage?: string;
}

type ServiceStage = 'queue' | 'washing' | 'drying' | 'done';

interface StageConfig {
  name: string;
  icon: React.ElementType;
  color: string;
  bgGradient: string;
  description: string;
}

const STAGES: Record<ServiceStage, StageConfig> = {
  queue: {
    name: 'En Espera',
    icon: Clock,
    color: '#94a3b8',
    bgGradient: 'from-slate-900 to-slate-950',
    description: 'Tu vehículo está en cola',
  },
  washing: {
    name: 'Lavando',
    icon: Droplets,
    color: '#22d3ee',
    bgGradient: 'from-cyan-950 to-blue-950',
    description: 'Limpieza profunda en proceso',
  },
  drying: {
    name: 'Secando',
    icon: Wind,
    color: '#3b82f6',
    bgGradient: 'from-blue-950 to-indigo-950',
    description: 'Secado y acabado final',
  },
  done: {
    name: 'Completado',
    icon: Sparkles,
    color: '#4ade80',
    bgGradient: 'from-green-950 to-emerald-950',
    description: '¡Tu vehículo está listo!',
  },
};

// Animated countdown component
const CountdownDisplay: React.FC<{ seconds: number; color: string }> = ({ seconds, color }) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <motion.div
      className="flex items-baseline gap-1 tabular-nums"
      key={seconds}
      initial={{ scale: 1.1, opacity: 0.8 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <motion.span
        className="text-4xl font-black"
        style={{ color }}
        animate={{ scale: seconds <= 60 ? [1, 1.1, 1] : 1 }}
        transition={{ duration: 0.5, repeat: seconds <= 60 ? Infinity : 0 }}
      >
        {minutes.toString().padStart(2, '0')}
      </motion.span>
      <span className="text-2xl font-bold text-slate-500">:</span>
      <motion.span
        className="text-4xl font-black"
        style={{ color }}
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        {secs.toString().padStart(2, '0')}
      </motion.span>
    </motion.div>
  );
};

// Stage indicator pills
const StageIndicators: React.FC<{ currentStage: ServiceStage }> = ({ currentStage }) => {
  const stages: ServiceStage[] = ['queue', 'washing', 'drying', 'done'];
  const currentIndex = stages.indexOf(currentStage);

  return (
    <div className="flex items-center gap-2">
      {stages.map((stage, index) => {
        const isActive = index === currentIndex;
        const isComplete = index < currentIndex;
        const config = STAGES[stage];
        const Icon = config.icon;

        return (
          <React.Fragment key={stage}>
            <motion.div
              className={`
                flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors
                ${isActive
                  ? 'border-current bg-current/20'
                  : isComplete
                    ? 'border-current bg-current'
                    : 'border-slate-700 bg-slate-800/50'
                }
              `}
              style={{ borderColor: isActive || isComplete ? config.color : undefined }}
              initial={false}
              animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
              transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
            >
              <Icon
                size={14}
                style={{ color: isActive || isComplete ? config.color : '#64748b' }}
              />
            </motion.div>

            {index < stages.length - 1 && (
              <motion.div
                className="w-8 h-0.5 rounded-full"
                style={{
                  backgroundColor: isComplete ? config.color : '#334155',
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isComplete ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// Stage change flash effect
const StageFlash: React.FC<{ stage: ServiceStage }> = ({ stage }) => {
  const config = STAGES[stage];

  return (
    <motion.div
      key={stage}
      className="absolute inset-0 pointer-events-none z-50"
      initial={{ opacity: 0.8 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        background: `radial-gradient(circle at center, ${config.color}40, transparent 70%)`,
      }}
    />
  );
};

export const ActiveServiceHudEnhanced: React.FC<ActiveServiceHudEnhancedProps> = ({
  onComplete,
  vehicleImage = '/suv-side.png',
}) => {
  // Configuration
  const TOTAL_DURATION = 3600; // 1 hour in seconds
  const SPEED_FACTOR = 20; // 1 real sec = 20 simulation seconds

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [previousStage, setPreviousStage] = useState<ServiceStage>('queue');
  const [showStageFlash, setShowStageFlash] = useState(false);

  const { celebrate, fireworks } = useConfetti();
  const haptic = useHapticFeedback();

  // Calculate current stage and progress
  const progressPercent = Math.min((elapsedSeconds / TOTAL_DURATION) * 100, 100);

  const getCurrentStage = useCallback((): ServiceStage => {
    if (elapsedSeconds >= TOTAL_DURATION) return 'done';
    if (elapsedSeconds >= 2400) return 'drying'; // Last 20 mins
    if (elapsedSeconds >= 600) return 'washing'; // 10-40 mins
    return 'queue'; // First 10 mins
  }, [elapsedSeconds]);

  const currentStage = getCurrentStage();
  const stageConfig = STAGES[currentStage];
  const remainingSeconds = Math.max(0, TOTAL_DURATION - elapsedSeconds);

  // Stage change detection
  useEffect(() => {
    if (currentStage !== previousStage) {
      setShowStageFlash(true);
      haptic.mediumTap();

      if (currentStage === 'done') {
        celebrate();
        setTimeout(fireworks, 500);

        // Send notification
        if ('Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification('🏁 ¡Tu auto está listo!', {
              body: 'El servicio iWash ha finalizado. Tu vehículo te espera impecable.',
              icon: '/icon-192.png',
              tag: 'iwash-completion',
              requireInteraction: true,
            });
          } catch (e) {
            console.log('Notification error:', e);
          }
        }

        if (navigator.vibrate) {
          navigator.vibrate([200, 100, 200, 100, 200]);
        }
      }

      setTimeout(() => setShowStageFlash(false), 500);
      setPreviousStage(currentStage);
    }
  }, [currentStage, previousStage, celebrate, fireworks, haptic]);

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= TOTAL_DURATION) {
          clearInterval(timer);
          onComplete();
          return prev;
        }
        return prev + SPEED_FACTOR;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`
        relative w-full rounded-[2rem] overflow-hidden
        bg-gradient-to-b ${stageConfig.bgGradient}
        border border-white/10 shadow-2xl
        transition-colors duration-1000
      `}
    >
      {/* Stage flash effect */}
      <AnimatePresence>
        {showStageFlash && <StageFlash stage={currentStage} />}
      </AnimatePresence>

      {/* Ambient glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 rounded-full blur-3xl pointer-events-none"
        animate={{
          backgroundColor: stageConfig.color,
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        aria-hidden="true"
      />

      {/* Header */}
      <div className="relative z-10 p-4 pb-0">
        <div className="flex items-center justify-between mb-4">
          {/* Stage name */}
          <motion.div
            key={currentStage}
            className="flex items-center gap-2"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <motion.div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: stageConfig.color }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span
              className="text-sm font-black uppercase tracking-widest"
              style={{ color: stageConfig.color }}
            >
              {stageConfig.name}
            </span>
          </motion.div>

          {/* Notification bell */}
          <motion.button
            className="p-2 rounded-full bg-white/5 border border-white/10"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Configurar notificaciones"
          >
            <Bell size={16} className="text-slate-400" />
          </motion.button>
        </div>

        {/* Stage indicators */}
        <div className="flex justify-center mb-4">
          <StageIndicators currentStage={currentStage} />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 px-4 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Vehicle transformation */}
          <div className="aspect-video">
            <VehicleTransformation
              progress={progressPercent}
              stage={currentStage}
              vehicleImage={vehicleImage}
            />
          </div>

          {/* Progress ring and countdown */}
          <div className="flex flex-col items-center justify-center gap-4 p-4 bg-slate-900/50 rounded-2xl border border-white/5">
            <ProgressRing
              progress={progressPercent}
              stage={currentStage}
              size={140}
              strokeWidth={8}
            />

            <div className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Tiempo restante
              </p>
              <CountdownDisplay
                seconds={remainingSeconds}
                color={stageConfig.color}
              />
            </div>

            {/* Stage description */}
            <motion.p
              key={currentStage}
              className="text-sm text-slate-400 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {stageConfig.description}
            </motion.p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-[10px] text-slate-500 mb-1">
            <span>Progreso total</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${STAGES.washing.color}, ${STAGES.drying.color}, ${STAGES.done.color})`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveServiceHudEnhanced;
