/**
 * Hook for haptic feedback (vibration) on mobile devices
 */
export const useHapticFeedback = () => {
  const isSupported = typeof navigator !== 'undefined' && 'vibrate' in navigator;

  const vibrate = (pattern: number | number[] = 10) => {
    if (isSupported) {
      navigator.vibrate(pattern);
    }
  };

  // Light tap feedback
  const lightTap = () => vibrate(10);

  // Medium tap feedback
  const mediumTap = () => vibrate(25);

  // Heavy tap feedback
  const heavyTap = () => vibrate(50);

  // Success feedback pattern
  const success = () => vibrate([10, 50, 10]);

  // Error feedback pattern
  const error = () => vibrate([50, 100, 50]);

  // Selection feedback
  const selection = () => vibrate(15);

  return {
    isSupported,
    vibrate,
    lightTap,
    mediumTap,
    heavyTap,
    success,
    error,
    selection,
  };
};

export default useHapticFeedback;
