import React, { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiOptions {
  particleCount?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  colors?: string[];
  origin?: { x: number; y: number };
}

// Default colors matching the app theme
const defaultColors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b'];

/**
 * Hook to trigger confetti effects
 */
export const useConfetti = () => {
  const fireConfetti = useCallback((options: ConfettiOptions = {}) => {
    const {
      particleCount = 100,
      spread = 70,
      startVelocity = 30,
      decay = 0.95,
      gravity = 1,
      colors = defaultColors,
      origin = { x: 0.5, y: 0.5 },
    } = options;

    confetti({
      particleCount,
      spread,
      startVelocity,
      decay,
      gravity,
      colors,
      origin,
      ticks: 200,
      disableForReducedMotion: true,
    });
  }, []);

  // Celebration burst from center
  const celebrate = useCallback(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: defaultColors,
      disableForReducedMotion: true,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  // Side cannons effect
  const sideCannons = useCallback(() => {
    const end = Date.now() + 1000;
    const colors = defaultColors;

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
        disableForReducedMotion: true,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  // Fireworks effect
  const fireworks = useCallback(() => {
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 0,
      colors: defaultColors,
      disableForReducedMotion: true,
    };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  }, []);

  // Stars falling effect
  const starsFalling = useCallback(() => {
    const defaults = {
      spread: 360,
      ticks: 100,
      gravity: 0,
      decay: 0.94,
      startVelocity: 30,
      colors: ['#FFE400', '#FFBD00', '#E89400', '#FFCA6C', '#FDFFB8'],
      shapes: ['star'] as confetti.Shape[],
      disableForReducedMotion: true,
    };

    function shoot() {
      confetti({
        ...defaults,
        particleCount: 40,
        scalar: 1.2,
        shapes: ['star'],
      });

      confetti({
        ...defaults,
        particleCount: 10,
        scalar: 0.75,
        shapes: ['circle'],
      });
    }

    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
  }, []);

  return {
    fireConfetti,
    celebrate,
    sideCannons,
    fireworks,
    starsFalling,
  };
};

// Component that auto-fires confetti on mount
interface ConfettiEffectProps {
  type?: 'celebrate' | 'sideCannons' | 'fireworks' | 'stars';
  trigger?: boolean;
}

export const ConfettiEffect: React.FC<ConfettiEffectProps> = ({
  type = 'celebrate',
  trigger = true,
}) => {
  const { celebrate, sideCannons, fireworks, starsFalling } = useConfetti();

  useEffect(() => {
    if (!trigger) return;

    switch (type) {
      case 'celebrate':
        celebrate();
        break;
      case 'sideCannons':
        sideCannons();
        break;
      case 'fireworks':
        fireworks();
        break;
      case 'stars':
        starsFalling();
        break;
    }
  }, [trigger, type, celebrate, sideCannons, fireworks, starsFalling]);

  return null;
};

export default ConfettiEffect;
