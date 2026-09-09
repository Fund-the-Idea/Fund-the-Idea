'use client';

import React, { useEffect, useState, useRef } from 'react';

interface TypewriterTitleProps {
  text: string;
  className?: string;
  typingSpeed?: number; // Average typing speed in ms per character
  deletingSpeed?: number; // Backspacing speed in ms per character
  holdDelay?: number; // Time to pause on completed text before backspacing
  startDelay?: number; // Initial delay before typing starts
  loop?: boolean; // Whether the typewriter continuously cycles
}

export const TypewriterTitle: React.FC<TypewriterTitleProps> = ({
  text,
  className = '',
  typingSpeed = 42,
  deletingSpeed = 20,
  holdDelay = 3500,
  startDelay = 400,
  loop = true,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'waiting' | 'deleting'>('typing');
  const isHoveredRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let currentIndex = 0;
    let currentPhase: 'typing' | 'waiting' | 'deleting' = 'typing';

    const step = () => {
      // If user hovers over title, gently pause to allow easy reading
      if (isHoveredRef.current) {
        timerRef.current = setTimeout(step, 150);
        return;
      }

      if (currentPhase === 'typing') {
        if (currentIndex < text.length) {
          currentIndex++;
          setDisplayedText(text.slice(0, currentIndex));
          setPhase('typing');

          const char = text[currentIndex - 1];
          let nextDelay = typingSpeed + (Math.random() * 12 - 6);
          if (char === ',') nextDelay += 140;
          if (char === '.') nextDelay += 200;

          timerRef.current = setTimeout(step, Math.max(15, nextDelay));
        } else {
          // Completed typing full sentence
          currentPhase = 'waiting';
          setPhase('waiting');

          if (loop) {
            timerRef.current = setTimeout(step, holdDelay);
          }
        }
      } else if (currentPhase === 'waiting') {
        currentPhase = 'deleting';
        setPhase('deleting');
        timerRef.current = setTimeout(step, deletingSpeed);
      } else if (currentPhase === 'deleting') {
        if (currentIndex > 0) {
          currentIndex--;
          setDisplayedText(text.slice(0, currentIndex));
          setPhase('deleting');
          timerRef.current = setTimeout(step, deletingSpeed);
        } else {
          // Backspaced back to start, pause then type again
          currentPhase = 'typing';
          setPhase('typing');
          timerRef.current = setTimeout(step, 500);
        }
      }
    };

    timerRef.current = setTimeout(step, startDelay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [text, typingSpeed, deletingSpeed, holdDelay, startDelay, loop]);

  return (
    <h1
      className={`hero-title typewriter-heading ${className}`.trim()}
      aria-label={text}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      title="Hover to pause animation"
    >
      {/* Ghost text reserves exact physical height & line wrap to guarantee zero layout shift */}
      <span className="typewriter-ghost" aria-hidden="true">
        {text}
      </span>

      {/* Visually animated text layer positioned seamlessly over ghost */}
      <span className="typewriter-visible" aria-hidden="true">
        {displayedText}
        <span
          className={`typewriter-cursor is-${phase}`}
          aria-hidden="true"
        />
      </span>
    </h1>
  );
};
