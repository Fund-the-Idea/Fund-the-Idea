'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export const CursorFollower: React.FC = () => {
  const followerRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const isTouchOrSmall =
      typeof window !== 'undefined' &&
      (window.innerWidth <= 1024 ||
        window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
        'ontouchstart' in window);

    if (!isTouchOrSmall) {
      setIsEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    const follower = followerRef.current;
    if (!follower) return;

    // Check if user prefers reduced motion.
    // Instead of killing the follower, use direct tracking (LERP = 1) so it doesn't cause vestibular lag.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const getLerpFactor = () => (prefersReducedMotion.matches ? 1.0 : 0.18);
    let lerpFactor = getLerpFactor();

    const handleMotionPreferenceChange = () => {
      lerpFactor = getLerpFactor();
    };
    prefersReducedMotion.addEventListener?.('change', handleMotionPreferenceChange);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isVisible = false;
    let hasPosition = false;
    let isMoving = false;
    let rafId: number | null = null;

    const render = () => {
      if (!hasPosition) {
        isMoving = false;
        rafId = null;
        return;
      }

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        currentX = targetX;
        currentY = targetY;
        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        isMoving = false;
        rafId = null;
        return;
      }

      currentX += dx * lerpFactor;
      currentY += dy * lerpFactor;
      follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      rafId = requestAnimationFrame(render);
    };

    const handlePointerMove = (e: PointerEvent | MouseEvent) => {
      // Ignore pure touch events on hybrid screens
      if ('pointerType' in e && e.pointerType === 'touch') {
        if (isVisible) {
          isVisible = false;
          follower.classList.remove('is-visible');
          follower.classList.add('is-hidden');
        }
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasPosition) {
        hasPosition = true;
        currentX = targetX;
        currentY = targetY;
        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      if (!isVisible) {
        isVisible = true;
        follower.classList.add('is-visible');
        follower.classList.remove('is-hidden');
      }

      if (!isMoving) {
        isMoving = true;
        rafId = requestAnimationFrame(render);
      }
    };

    const handlePointerLeave = () => {
      isVisible = false;
      isMoving = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      follower.classList.remove('is-visible');
      follower.classList.add('is-hidden');
    };

    const handlePointerEnter = (e: PointerEvent | MouseEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      currentX = targetX;
      currentY = targetY;
      hasPosition = true;
      follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      isVisible = true;
      follower.classList.add('is-visible');
      follower.classList.remove('is-hidden');
    };

    const handlePointerDown = (e: PointerEvent | MouseEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      follower.classList.add('is-active');
    };

    const handlePointerUp = () => {
      follower.classList.remove('is-active');
    };

    // Interactive element detection via event delegation
    const INTERACTIVE_SELECTOR =
      'a, button, [role="button"], input, textarea, select, label, summary, [tabindex]:not([tabindex="-1"]), [class*="card"], [class*="btn"], [class*="button"], [class*="nav-"], [class*="tab"], img, video, svg, [data-cursor-interactive]';

    const checkInteractive = (element: Element | null): boolean => {
      if (!element) return false;
      return Boolean(element.closest(INTERACTIVE_SELECTOR));
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (checkInteractive(target)) {
        follower.classList.add('is-hovering');
      }
    };

    const handlePointerOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (!checkInteractive(related)) {
        follower.classList.remove('is-hovering');
      }
    };

    // Attach listeners
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.documentElement.addEventListener('pointerenter', handlePointerEnter);
    document.addEventListener('mouseover', handlePointerOver, { passive: true });
    document.addEventListener('mouseout', handlePointerOut, { passive: true });

    // Handle window blur / focus
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      prefersReducedMotion.removeEventListener?.('change', handleMotionPreferenceChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.documentElement.removeEventListener('pointerenter', handlePointerEnter);
      document.removeEventListener('mouseover', handlePointerOver);
      document.removeEventListener('mouseout', handlePointerOut);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [isEnabled]);

  // Reset interactive/active states on route changes
  useEffect(() => {
    if (followerRef.current) {
      followerRef.current.classList.remove('is-hovering');
      followerRef.current.classList.remove('is-active');
    }
  }, [pathname]);

  if (!isEnabled) {
    return null;
  }

  return (
    <div
      ref={followerRef}
      className="custom-cursor-follower is-hidden"
      aria-hidden="true"
    >
      <div className="custom-cursor-follower-ring" />
    </div>
  );
};
