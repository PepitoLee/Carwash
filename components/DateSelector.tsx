import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface DateOption {
  day: string;
  num: number;
  label: string;
  available: boolean;
  availabilityLevel?: 'high' | 'medium' | 'low' | 'none';
  slotsRemaining?: number;
}

interface DateSelectorProps {
  dates: DateOption[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}

// Availability colors and gradients
const availabilityStyles = {
  high: {
    gradient: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    glow: 'shadow-[0_0_20px_rgba(6,182,212,0.2)]',
    dot: 'bg-cyan-400',
    text: 'text-cyan-400',
  },
  medium: {
    gradient: 'from-amber-500/20 to-orange-500/20',
    border: 'border-amber-500/30',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]',
    dot: 'bg-amber-400',
    text: 'text-amber-400',
  },
  low: {
    gradient: 'from-red-500/20 to-pink-500/20',
    border: 'border-red-500/30',
    glow: 'shadow-[0_0_20px_rgba(239,68,68,0.2)]',
    dot: 'bg-red-400',
    text: 'text-red-400',
  },
  none: {
    gradient: 'from-slate-800/50 to-slate-900/50',
    border: 'border-slate-700/30',
    glow: '',
    dot: 'bg-slate-600',
    text: 'text-slate-600',
  },
};

// Single date card component
const DateCard: React.FC<{
  date: DateOption;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}> = ({ date, isSelected, onSelect, index }) => {
  const haptic = useHapticFeedback();
  const level = date.availabilityLevel || (date.available ? 'high' : 'none');
  const styles = availabilityStyles[level];

  const handleClick = () => {
    if (!date.available) return;
    haptic.selection();
    onSelect();
  };

  return (
    <motion.button
      type="button"
      disabled={!date.available}
      onClick={handleClick}
      role="radio"
      aria-checked={isSelected}
      aria-label={`${date.day} ${date.num} de ${date.label}${!date.available ? ' - No disponible' : ''}`}
      className={`
        flex-shrink-0 relative w-[72px] h-[100px] rounded-2xl flex flex-col items-center justify-center
        transition-all duration-300 overflow-hidden
        ${isSelected
          ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white scale-110 shadow-[0_0_25px_rgba(6,182,212,0.5)] z-10 border-0'
          : date.available
            ? `bg-gradient-to-br ${styles.gradient} border ${styles.border} text-slate-300 hover:scale-105`
            : 'bg-slate-900/50 border border-slate-800/50 text-slate-600 opacity-50 cursor-not-allowed'
        }
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={date.available && !isSelected ? { scale: 1.05 } : undefined}
      whileTap={date.available ? { scale: 0.95 } : undefined}
    >
      {/* Glow effect for available dates */}
      {!isSelected && date.available && (
        <motion.div
          className={`absolute inset-0 rounded-2xl ${styles.glow}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        />
      )}

      {/* Selected state pulse */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          initial={{ boxShadow: '0 0 0 0 rgba(6, 182, 212, 0.5)' }}
          animate={{ boxShadow: ['0 0 0 0 rgba(6, 182, 212, 0.5)', '0 0 0 8px rgba(6, 182, 212, 0)', '0 0 0 0 rgba(6, 182, 212, 0)'] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <span
        className={`text-[10px] font-bold uppercase mb-1 ${isSelected ? 'text-white/80' : ''}`}
        aria-hidden="true"
      >
        {date.day}
      </span>
      <motion.span
        className={`text-2xl font-black leading-none ${isSelected ? 'text-white' : ''}`}
        animate={isSelected ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      >
        {date.num}
      </motion.span>
      <span
        className={`text-[9px] font-medium mt-1 ${isSelected ? 'text-white/70' : ''}`}
        aria-hidden="true"
      >
        {date.label}
      </span>

      {/* Availability indicator dot */}
      {!isSelected && date.available && (
        <motion.div
          className={`absolute bottom-2 w-2 h-2 rounded-full ${styles.dot}`}
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          aria-hidden="true"
        />
      )}

      {/* Slots remaining badge */}
      {date.slotsRemaining !== undefined && date.slotsRemaining > 0 && date.slotsRemaining <= 3 && !isSelected && (
        <motion.div
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          aria-label={`${date.slotsRemaining} espacios disponibles`}
        >
          {date.slotsRemaining}
        </motion.div>
      )}

      {/* Checkmark for selected */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            className="absolute top-2 right-2"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.path
                d="M5 12l5 5L20 7"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export const DateSelector: React.FC<DateSelectorProps> = ({
  dates,
  selectedIndex,
  onSelect,
  className = '',
}) => {
  return (
    <div className={`overflow-visible ${className}`}>
      <motion.div
        className="flex space-x-3 overflow-x-auto no-scrollbar pb-2 px-1"
        role="radiogroup"
        aria-label="Selecciona una fecha"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {dates.map((date, index) => (
          <DateCard
            key={index}
            date={date}
            isSelected={selectedIndex === index}
            onSelect={() => onSelect(index)}
            index={index}
          />
        ))}
      </motion.div>

      {/* Legend */}
      <motion.div
        className="flex items-center justify-center gap-4 mt-4 text-[10px]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
          <span className="text-slate-500">Alta disponibilidad</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-amber-400" aria-hidden="true" />
          <span className="text-slate-500">Media</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" aria-hidden="true" />
          <span className="text-slate-500">Pocas</span>
        </div>
      </motion.div>
    </div>
  );
};

export default DateSelector;
