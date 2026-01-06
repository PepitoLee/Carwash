import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Zap, Shield, Award } from 'lucide-react';
import { Staff } from '../types';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface StaffCardProps {
  staff: Staff;
  isSelected: boolean;
  isActive: boolean; // Currently visible in carousel
  position: 'prev' | 'active' | 'next' | 'hidden';
  onSelect?: () => void;
}

// Animated skill bar
const SkillBar: React.FC<{ label: string; value: number; color: string; delay?: number }> = ({
  label,
  value,
  color,
  delay = 0,
}) => (
  <div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
    <div className="flex justify-between text-[9px] uppercase font-bold text-slate-400 mb-1">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-1.5 w-full bg-slate-700/50 rounded-full overflow-hidden" aria-hidden="true">
      <motion.div
        className={`h-full ${color} rounded-full`}
        initial={{ width: 0, boxShadow: 'none' }}
        animate={{
          width: `${value}%`,
          boxShadow: `0 0 10px currentColor`,
        }}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        style={{ originX: 0 }}
      />
    </div>
  </div>
);

// Animated star rating
const AnimatedRating: React.FC<{ rating: number; likes: number }> = ({ rating, likes }) => {
  return (
    <div className="flex items-center justify-between pt-2 border-t border-white/10 mt-2">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star, i) => {
          const filled = star <= Math.floor(rating);
          const partial = star === Math.ceil(rating) && rating % 1 !== 0;

          return (
            <motion.div
              key={star}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 15,
                delay: i * 0.1,
              }}
            >
              <Star
                size={14}
                className={`${filled || partial ? 'text-amber-400' : 'text-slate-600'} mr-0.5`}
                fill={filled ? 'currentColor' : partial ? 'url(#halfGradient)' : 'none'}
                aria-hidden="true"
              />
            </motion.div>
          );
        })}
        <motion.span
          className="font-bold text-sm text-amber-400 ml-1"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          {rating}
        </motion.span>
        <span className="sr-only">estrellas</span>
      </div>
      <motion.span
        className="text-[10px] text-slate-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {likes} likes
      </motion.span>
    </div>
  );
};

// Badge component
const StaffBadge: React.FC<{ type: string }> = ({ type }) => {
  const badges: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
    fast: { icon: <Zap size={10} />, label: 'Rápido', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
    premium: { icon: <Award size={10} />, label: 'Premium', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    trusted: { icon: <Shield size={10} />, label: 'Confiable', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  };

  const badge = badges[type];
  if (!badge) return null;

  return (
    <motion.span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge.color}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {badge.icon}
      {badge.label}
    </motion.span>
  );
};

export const StaffCard: React.FC<StaffCardProps> = ({
  staff,
  isSelected,
  isActive,
  position,
  onSelect,
}) => {
  const haptic = useHapticFeedback();

  // Get transform based on position
  const getTransform = () => {
    switch (position) {
      case 'prev':
        return {
          x: '-110%',
          scale: 0.85,
          rotateY: 15,
          opacity: 0.5,
          zIndex: 10,
        };
      case 'next':
        return {
          x: '110%',
          scale: 0.85,
          rotateY: -15,
          opacity: 0.5,
          zIndex: 10,
        };
      case 'active':
        return {
          x: '0%',
          scale: 1,
          rotateY: 0,
          opacity: 1,
          zIndex: 20,
        };
      default:
        return {
          x: '0%',
          scale: 0.8,
          rotateY: 0,
          opacity: 0,
          zIndex: 0,
        };
    }
  };

  const transform = getTransform();

  // Skills based on staff
  const getSkills = () => {
    const skills = [
      { label: 'Velocidad', value: staff.id === '2' ? 95 : 80, color: 'bg-amber-400' },
      { label: 'Detalle', value: staff.id === '1' || staff.id === '3' ? 98 : 85, color: 'bg-purple-400' },
    ];
    return skills;
  };

  // Badges based on staff
  const getBadges = () => {
    if (staff.id === '1') return ['premium', 'trusted'];
    if (staff.id === '2') return ['fast'];
    if (staff.id === '3') return ['premium'];
    return [];
  };

  const handleClick = () => {
    if (onSelect && isActive) {
      haptic.selection();
      onSelect();
    }
  };

  return (
    <motion.article
      className="absolute w-[80%] max-w-[300px] cursor-pointer"
      initial={false}
      animate={{
        x: transform.x,
        scale: transform.scale,
        rotateY: transform.rotateY,
        opacity: transform.opacity,
        zIndex: transform.zIndex,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 30,
      }}
      onClick={handleClick}
      aria-hidden={!isActive}
      aria-label={isActive ? `${staff.name}, ${staff.role}, calificación ${staff.rating} estrellas` : undefined}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Spotlight glow effect when active */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="absolute -inset-4 rounded-[3rem] pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              background: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.2) 0%, transparent 70%)',
              filter: 'blur(20px)',
            }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* The Card */}
      <motion.div
        className={`
          relative rounded-[2.5rem] overflow-hidden bg-slate-900 shadow-2xl border aspect-[3/4]
          transition-colors duration-300
          ${isActive ? 'border-cyan-500/50' : 'border-white/10'}
        `}
        whileHover={isActive ? { scale: 1.02 } : undefined}
        whileTap={isActive ? { scale: 0.98 } : undefined}
      >
        {/* Animated border glow */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              boxShadow: '0 0 30px rgba(6, 182, 212, 0.3), inset 0 0 30px rgba(6, 182, 212, 0.05)',
            }}
            aria-hidden="true"
          />
        )}

        {/* Image */}
        <div className="absolute inset-0">
          <motion.img
            src={staff.avatarUrl}
            alt={`Foto de ${staff.name}`}
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: isActive ? 1 : 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Badges (top right) */}
        {isActive && (
          <div className="absolute top-4 right-4 flex flex-col gap-1">
            {getBadges().map((badge, i) => (
              <motion.div
                key={badge}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <StaffBadge type={badge} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-full">
          <motion.div
            className="mb-4"
            initial={false}
            animate={{ y: isActive ? 0 : 10, opacity: isActive ? 1 : 0.8 }}
          >
            <motion.h2
              className="text-3xl font-black text-white leading-none mb-1 drop-shadow-lg"
              layoutId={`staff-name-${staff.id}`}
            >
              {staff.name}
            </motion.h2>
            <motion.p
              className="text-cyan-400 font-bold text-xs uppercase tracking-widest"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {staff.role}
            </motion.p>
          </motion.div>

          {/* Skills - Only show when active */}
          <AnimatePresence>
            {isActive && (
              <motion.div
                className="space-y-3 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                {getSkills().map((skill, i) => (
                  <SkillBar
                    key={skill.label}
                    label={skill.label}
                    value={skill.value}
                    color={skill.color}
                    delay={0.2 + i * 0.1}
                  />
                ))}

                <AnimatedRating rating={staff.rating} likes={staff.likes} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Selection indicator pulse */}
        {isSelected && isActive && (
          <motion.div
            className="absolute inset-0 rounded-[2.5rem] border-2 border-cyan-400 pointer-events-none"
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{
              opacity: [0.5, 0, 0.5],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            aria-hidden="true"
          />
        )}
      </motion.div>
    </motion.article>
  );
};

export default StaffCard;
