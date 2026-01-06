import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

interface RippleProps {
  x: number;
  y: number;
  id: number;
}

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  hapticFeedback?: boolean;
  rippleColor?: string;
}

const variantStyles = {
  primary: {
    base: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25',
    hover: 'hover:shadow-cyan-500/40 hover:shadow-xl',
    active: 'active:shadow-cyan-500/20',
    ripple: 'rgba(255, 255, 255, 0.4)',
  },
  secondary: {
    base: 'bg-slate-800 text-slate-200 border border-slate-700',
    hover: 'hover:bg-slate-700 hover:border-slate-600',
    active: 'active:bg-slate-800',
    ripple: 'rgba(148, 163, 184, 0.3)',
  },
  ghost: {
    base: 'bg-transparent text-slate-300',
    hover: 'hover:bg-slate-800/50',
    active: 'active:bg-slate-800',
    ripple: 'rgba(148, 163, 184, 0.2)',
  },
  danger: {
    base: 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/25',
    hover: 'hover:shadow-red-500/40 hover:shadow-xl',
    active: 'active:shadow-red-500/20',
    ripple: 'rgba(255, 255, 255, 0.4)',
  },
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm rounded-lg',
  md: 'px-4 py-2.5 text-base rounded-xl',
  lg: 'px-6 py-3.5 text-lg rounded-2xl',
};

export const RippleButton: React.FC<RippleButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  hapticFeedback = true,
  rippleColor,
  className = '',
  onClick,
  disabled,
  ...props
}) => {
  const [ripples, setRipples] = useState<RippleProps[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleIdRef = useRef(0);
  const haptic = useHapticFeedback();

  const styles = variantStyles[variant];

  const createRipple = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const newRipple: RippleProps = {
      x,
      y,
      id: rippleIdRef.current++,
    };

    setRipples((prev) => [...prev, newRipple]);

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  }, []);

  const handleClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;

    createRipple(event);

    if (hapticFeedback && haptic.isSupported) {
      haptic.mediumTap();
    }

    onClick?.(event);
  }, [disabled, loading, createRipple, hapticFeedback, haptic, onClick]);

  return (
    <motion.button
      ref={buttonRef}
      className={`
        relative overflow-hidden
        font-bold uppercase tracking-wider
        transition-all duration-200
        transform-gpu
        ${styles.base}
        ${styles.hover}
        ${styles.active}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      onClick={handleClick}
      disabled={disabled || loading}
      whileTap={!disabled && !loading ? { scale: 0.97, y: 2 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      {...props}
    >
      {/* Ripple effects */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              backgroundColor: rippleColor || styles.ripple,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ width: 0, height: 0, opacity: 0.5 }}
            animate={{ width: 300, height: 300, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            aria-hidden="true"
          />
        ))}
      </AnimatePresence>

      {/* Loading spinner */}
      {loading && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-inherit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            aria-label="Cargando"
          />
        </motion.div>
      )}

      {/* Button content */}
      <span className={`relative z-10 flex items-center justify-center gap-2 ${loading ? 'opacity-0' : ''}`}>
        {children}
      </span>

      {/* Shine effect overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 55%, transparent 60%)',
          backgroundSize: '200% 100%',
        }}
        initial={{ backgroundPosition: '200% 0' }}
        whileHover={{ backgroundPosition: '-200% 0' }}
        transition={{ duration: 0.8 }}
        aria-hidden="true"
      />
    </motion.button>
  );
};

// Icon Button variant with ripple
interface IconButtonProps extends Omit<RippleButtonProps, 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  'aria-label': ariaLabel,
  size = 'md',
  ...props
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <RippleButton
      {...props}
      size={size}
      className={`${iconSizes[size]} !p-0 flex items-center justify-center ${props.className || ''}`}
      aria-label={ariaLabel}
    >
      {icon}
    </RippleButton>
  );
};

export default RippleButton;
