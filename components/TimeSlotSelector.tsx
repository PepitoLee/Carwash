import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Zap } from 'lucide-react';
import { BookingSlot } from '../types';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface TimeSlotSelectorProps {
  slots: BookingSlot[];
  selectedTime: string | null;
  onSelect: (time: string) => void;
  period: 'morning' | 'afternoon';
  className?: string;
}

// Single time slot button
const TimeSlotButton: React.FC<{
  slot: BookingSlot;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}> = ({ slot, isSelected, onSelect, index }) => {
  const haptic = useHapticFeedback();

  const handleClick = () => {
    if (!slot.available) return;
    haptic.lightTap();
    onSelect();
  };

  // Check if it's a popular time
  const isPopular = slot.time === '10:00' || slot.time === '11:00' || slot.time === '16:00';

  return (
    <motion.button
      type="button"
      disabled={!slot.available}
      onClick={handleClick}
      role="radio"
      aria-checked={isSelected}
      aria-label={`${slot.time}${!slot.available ? ' - No disponible' : ''}${isPopular ? ' - Hora popular' : ''}`}
      className={`
        relative h-11 rounded-xl text-xs font-bold transition-all duration-300 border overflow-hidden
        ${!slot.available
          ? 'bg-transparent border-transparent text-slate-600 cursor-not-allowed line-through'
          : isSelected
            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105 z-10'
            : 'bg-slate-800/70 border-slate-700/50 text-slate-300 hover:bg-slate-700/70 hover:border-slate-600'
        }
      `}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03 }}
      whileHover={slot.available && !isSelected ? { scale: 1.05, y: -2 } : undefined}
      whileTap={slot.available ? { scale: 0.95 } : undefined}
    >
      {/* Popular badge */}
      {isPopular && slot.available && !isSelected && (
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 + index * 0.03 }}
          aria-hidden="true"
        >
          <Zap size={10} className="text-white" />
        </motion.div>
      )}

      {/* Shimmer effect on hover */}
      {slot.available && !isSelected && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full"
          whileHover={{ x: '200%' }}
          transition={{ duration: 0.6 }}
          aria-hidden="true"
        />
      )}

      {/* Selected glow pulse */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-xl"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(6, 182, 212, 0.4)',
              '0 0 0 4px rgba(6, 182, 212, 0)',
            ],
          }}
          transition={{ duration: 1, repeat: Infinity }}
          aria-hidden="true"
        />
      )}

      <span className="relative z-10">{slot.time}</span>

      {/* Checkmark animation */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            className="absolute right-1.5 top-1/2 -translate-y-1/2"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.path
                d="M5 12l5 5L20 7"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.2 }}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({
  slots,
  selectedTime,
  onSelect,
  period,
  className = '',
}) => {
  const Icon = period === 'morning' ? Sun : Moon;
  const iconColor = period === 'morning' ? 'text-amber-400' : 'text-indigo-400';
  const label = period === 'morning' ? 'Mañana' : 'Tarde';

  return (
    <fieldset className={className}>
      <motion.legend
        className="flex items-center mb-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          animate={{ rotate: period === 'morning' ? [0, 15, 0] : [0, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon size={14} className={iconColor} aria-hidden="true" />
        </motion.div>
        <span className="ml-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          {label}
        </span>
        <span className="ml-2 text-[10px] text-slate-600">
          ({slots.filter(s => s.available).length} disponibles)
        </span>
      </motion.legend>

      <div
        className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2"
        role="radiogroup"
        aria-label={`Horarios de ${label}`}
      >
        {slots.map((slot, index) => (
          <TimeSlotButton
            key={slot.time}
            slot={slot}
            isSelected={selectedTime === slot.time}
            onSelect={() => onSelect(slot.time)}
            index={index}
          />
        ))}
      </div>
    </fieldset>
  );
};

export default TimeSlotSelector;
