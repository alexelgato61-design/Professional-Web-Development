'use client';

import { useState, useEffect, useRef } from 'react';

interface UseCountAnimationProps {
  end: number;
  duration?: number;
  start?: number;
  isVisible?: boolean;
}

export const useCountAnimation = ({ 
  end, 
  duration = 2000, 
  start = 0, 
  isVisible = false 
}: UseCountAnimationProps) => {
  const [count, setCount] = useState(start);
  const [hasStarted, setHasStarted] = useState(false);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible || hasStarted) return;

    setHasStarted(true);
    const startTime = Date.now();
    const startValue = start;
    const endValue = end;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      const currentValue = Math.round(
        startValue + (endValue - startValue) * easeOutQuart
      );
      
      setCount(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [end, duration, start, isVisible, hasStarted]);

  return count;
};