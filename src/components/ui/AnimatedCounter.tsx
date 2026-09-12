'use client';

import React, { useEffect, useState, useRef } from 'react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  delay?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 1600,
  delay = 0,
  className = '',
}) => {
  // Helper to extract prefix, number, decimals, suffix
  const parseValue = (val: string) => {
    const match = val.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) return { prefix: '', target: 0, decimals: 0, suffix: val };
    const prefix = match[1] || '';
    const numStr = match[2];
    const suffix = match[3] || '';
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const target = parseFloat(numStr);
    return { prefix, target, decimals, suffix };
  };

  const { prefix, target, decimals, suffix } = parseValue(value);

  // Start with zero format so user immediately sees 0 on initial render
  const initialZeroStr = `${prefix}${(0).toFixed(decimals)}${suffix}`;
  const [displayValue, setDisplayValue] = useState<string>(initialZeroStr);

  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;

    let isCancelled = false;
    let animationFrameId: number;
    let timeoutId: NodeJS.Timeout;

    // Reset to zero format
    setDisplayValue(`${prefix}${(0).toFixed(decimals)}${suffix}`);

    const startAnimation = () => {
      if (isCancelled) return;
      const startTime = performance.now();

      // Smooth easeOutCubic: steady initial ascent, smooth decelerating landing
      // This ensures every number transition from 0 upwards is visibly legible
      const easeOutCubic = (x: number): number => {
        return 1 - Math.pow(1 - x, 3);
      };

      const step = (now: number) => {
        if (isCancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);
        const currentNum = easedProgress * target;

        if (progress < 1) {
          const formatted =
            decimals > 0
              ? currentNum.toFixed(decimals)
              : Math.round(currentNum).toString();
          setDisplayValue(`${prefix}${formatted}${suffix}`);
          animationFrameId = requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    };

    // Use IntersectionObserver so the counting starts when the counter enters the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          // Pause briefly on 0 so the eye clearly registers the zero starting state
          timeoutId = setTimeout(startAnimation, delay + 220);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      isCancelled = true;
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, [value, duration, delay, prefix, target, decimals, suffix]);

  return (
    <span
      ref={counterRef}
      className={`animated-counter-val ${className}`}
      aria-label={value}
      style={{ display: 'inline-block', fontVariantNumeric: 'tabular-nums' }}
    >
      {displayValue}
    </span>
  );
};

