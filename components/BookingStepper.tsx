import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, CheckCircle, Clock } from 'lucide-react';

interface BookingStepperProps {
  currentStep: number; // 0, 1, or 2
  steps?: { label: string; icon: React.ElementType }[];
}

const defaultSteps = [
  { label: 'Fecha y Hora', icon: Calendar },
  { label: 'Especialista', icon: User },
  { label: 'Confirmación', icon: CheckCircle },
];

export const BookingStepper: React.FC<BookingStepperProps> = ({
  currentStep,
  steps = defaultSteps,
}) => {
  return (
    <div className="w-full px-4 py-6" role="navigation" aria-label="Progreso de reserva">
      <div className="relative flex items-center justify-between">
        {/* Background line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-700/50 -translate-y-1/2 mx-8" aria-hidden="true" />

        {/* Animated progress line */}
        <motion.div
          className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 -translate-y-1/2 mx-8 origin-left"
          initial={{ scaleX: 0 }}
          animate={{
            scaleX: currentStep / (steps.length - 1),
          }}
          transition={{
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
          }}
          style={{
            width: `calc(100% - 4rem)`,
            boxShadow: '0 0 10px rgba(6, 182, 212, 0.5)',
          }}
          aria-hidden="true"
        />

        {/* Steps */}
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isPending = index > currentStep;
          const Icon = step.icon;

          return (
            <div
              key={index}
              className="relative z-10 flex flex-col items-center"
              aria-current={isCurrent ? 'step' : undefined}
            >
              {/* Step circle */}
              <motion.div
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center
                  border-2 transition-colors duration-300
                  ${isCompleted
                    ? 'bg-gradient-to-br from-cyan-500 to-blue-600 border-cyan-400'
                    : isCurrent
                      ? 'bg-slate-900 border-cyan-500'
                      : 'bg-slate-900 border-slate-700'
                  }
                `}
                initial={false}
                animate={isCompleted ? {
                  scale: [1, 1.2, 1],
                } : {}}
                transition={{ duration: 0.3 }}
              >
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                    }}
                  >
                    <CheckCircle
                      size={24}
                      className="text-white"
                      aria-hidden="true"
                    />
                  </motion.div>
                ) : (
                  <Icon
                    size={20}
                    className={`
                      transition-colors duration-300
                      ${isCurrent ? 'text-cyan-400' : 'text-slate-500'}
                    `}
                    aria-hidden="true"
                  />
                )}

                {/* Pulse effect for current step */}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-cyan-500"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{
                      scale: [1, 1.4, 1.4],
                      opacity: [0.5, 0, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Glow effect for completed/current */}
                {(isCompleted || isCurrent) && (
                  <div
                    className="absolute inset-0 rounded-full blur-md opacity-30"
                    style={{
                      background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                    }}
                    aria-hidden="true"
                  />
                )}
              </motion.div>

              {/* Step label */}
              <motion.span
                className={`
                  mt-3 text-xs font-bold uppercase tracking-wider text-center
                  transition-colors duration-300
                  ${isCompleted
                    ? 'text-cyan-400'
                    : isCurrent
                      ? 'text-white'
                      : 'text-slate-500'
                  }
                `}
                initial={false}
                animate={isCurrent ? { y: [0, -2, 0] } : {}}
                transition={{ duration: 0.3 }}
              >
                {step.label}
              </motion.span>

              {/* Step number badge */}
              <span className="sr-only">
                Paso {index + 1} de {steps.length}: {step.label}
                {isCompleted && ' - Completado'}
                {isCurrent && ' - Actual'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Current step indicator text */}
      <motion.div
        className="text-center mt-4"
        key={currentStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="text-slate-500 text-xs font-mono">
          Paso {currentStep + 1} de {steps.length}
        </span>
      </motion.div>
    </div>
  );
};

export default BookingStepper;
