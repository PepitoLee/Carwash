import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded' | 'car';
  width?: string | number;
  height?: string | number;
  animation?: 'pulse' | 'shimmer' | 'wave' | 'none';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'text',
  width,
  height,
  animation = 'shimmer',
}) => {
  const baseClasses = 'bg-slate-800/50';

  const variantClasses = {
    text: 'rounded h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    rounded: 'rounded-2xl',
    car: 'rounded-2xl',
  };

  const style: React.CSSProperties = {
    width: width ?? (variant === 'text' ? '100%' : undefined),
    height: height ?? (variant === 'circular' ? width : undefined),
  };

  // Premium shimmer animation
  if (animation === 'shimmer') {
    return (
      <div
        className={`${baseClasses} ${variantClasses[variant]} relative overflow-hidden ${className}`}
        style={style}
        aria-hidden="true"
        role="presentation"
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(148, 163, 184, 0.1) 20%, rgba(148, 163, 184, 0.2) 50%, rgba(148, 163, 184, 0.1) 80%, transparent 100%)',
          }}
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    );
  }

  // Wave animation
  if (animation === 'wave') {
    return (
      <div
        className={`${baseClasses} ${variantClasses[variant]} relative overflow-hidden ${className}`}
        style={style}
        aria-hidden="true"
        role="presentation"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"
          animate={{
            x: ['-100%', '100%'],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    );
  }

  const animationClasses = {
    pulse: 'animate-pulse',
    none: '',
    shimmer: '',
    wave: '',
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
      style={style}
      aria-hidden="true"
      role="presentation"
    />
  );
};

// Pre-built skeleton patterns
export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`glass-card rounded-2xl p-4 ${className}`} aria-hidden="true">
    <div className="flex items-start space-x-4">
      <Skeleton variant="circular" width={48} height={48} />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" width="60%" height={16} />
        <Skeleton variant="text" width="40%" height={12} />
      </div>
    </div>
    <div className="mt-4 space-y-2">
      <Skeleton variant="text" height={12} />
      <Skeleton variant="text" width="80%" height={12} />
    </div>
  </div>
);

export const SkeletonButton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <Skeleton
    variant="rounded"
    height={48}
    className={`w-full ${className}`}
    aria-hidden="true"
  />
);

export const SkeletonAvatar: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = '',
}) => (
  <Skeleton
    variant="circular"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  />
);

export const SkeletonText: React.FC<{
  lines?: number;
  className?: string;
}> = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2 ${className}`} aria-hidden="true">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        variant="text"
        width={i === lines - 1 ? '60%' : '100%'}
        height={14}
      />
    ))}
  </div>
);

export const SkeletonStaffCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-col items-center space-y-3 ${className}`} aria-hidden="true">
    <Skeleton variant="circular" width={64} height={64} />
    <Skeleton variant="text" width={80} height={12} />
  </div>
);

export const SkeletonVehicleHud: React.FC = () => (
  <div className="glass-card-premium rounded-[2.5rem] p-6 aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" aria-hidden="true">
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <Skeleton variant="text" width={120} height={20} />
          <Skeleton variant="text" width={80} height={14} />
        </div>
        <Skeleton variant="circular" width={40} height={40} />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <Skeleton variant="rounded" width="60%" height="50%" />
      </div>
      <div className="flex justify-between mt-4">
        <Skeleton variant="rounded" width={100} height={32} />
        <Skeleton variant="rounded" width={100} height={32} />
      </div>
    </div>
  </div>
);

// Loading screen component
export const LoadingScreen: React.FC<{ message?: string }> = ({
  message = 'Cargando...',
}) => (
  <div
    className="min-h-screen bg-[#020617] flex flex-col items-center justify-center"
    role="status"
    aria-live="polite"
    aria-label={message}
  >
    <div className="relative w-16 h-16 mb-4">
      <div className="absolute inset-0 border-4 border-slate-800 rounded-full" />
      <div className="absolute inset-0 border-4 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
    </div>
    <p className="text-slate-400 text-sm font-medium">{message}</p>
    <span className="sr-only">{message}</span>
  </div>
);

export default Skeleton;
