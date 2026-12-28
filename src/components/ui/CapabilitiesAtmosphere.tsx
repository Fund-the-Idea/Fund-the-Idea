'use client';

import React, { useRef, useEffect } from 'react';

export const CapabilitiesAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number | null = null;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let canvasRect = canvas.getBoundingClientRect();

    // Cache static 64px grid on an offscreen canvas so we don't stroke 40+ paths every frame
    const gridCanvas = document.createElement('canvas');
    const gridCtx = gridCanvas.getContext('2d');
    const drawStaticGrid = () => {
      gridCanvas.width = width;
      gridCanvas.height = height;
      if (!gridCtx) return;
      gridCtx.clearRect(0, 0, width, height);
      const gridSize = 64;
      gridCtx.lineWidth = 0.5;
      gridCtx.strokeStyle = 'rgba(12, 27, 72, 0.035)';
      gridCtx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        gridCtx.moveTo(x, 0);
        gridCtx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        gridCtx.moveTo(0, y);
        gridCtx.lineTo(width, y);
      }
      gridCtx.stroke();
    };
    drawStaticGrid();

    const updateRect = () => {
      if (canvas) canvasRect = canvas.getBoundingClientRect();
    };
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      canvasRect = canvas.getBoundingClientRect();
      drawStaticGrid();
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', updateRect, { passive: true });

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', updateRect);
      };
    }

    // Elegant, subtle drifting particles
    const particleCount = 26;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 2 + 1.2,
      alpha: Math.random() * 0.25 + 0.15,
    }));

    const mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX - canvasRect.left;
      mouse.y = e.clientY - canvasRect.top;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let isOnScreen = true;
    const isRunning = () => isOnScreen && !document.hidden;

    const render = () => {
      if (!isRunning()) {
        animId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(gridCanvas, 0, 0);

      // Draw connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;
        if (p1.x < 0) p1.x = width;
        if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        if (p1.y > height) p1.y = 0;

        // Mouse gentle interaction
        const dxM = p1.x - mouse.x;
        const dyM = p1.y - mouse.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM > 0 && distM < 160) {
          p1.x += (dxM / distM) * 0.6;
          p1.y += (dyM / distM) * 0.6;
        }

        // Particle circle
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(98, 167, 234, ${p1.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(98, 167, 234, ${0.1 * (1 - dist / 180)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    const syncLoop = () => {
      if (isRunning() && animId === null) {
        animId = requestAnimationFrame(render);
      } else if (!isRunning() && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting;
      syncLoop();
    });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', syncLoop);

    syncLoop();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="capabilities-atmosphere-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="capabilities-atmosphere-canvas" />
      <div className="capabilities-aura-orb capabilities-aura-orb-1" />
      <div className="capabilities-aura-orb capabilities-aura-orb-2" />
      <div className="capabilities-aura-orb capabilities-aura-orb-3" />
    </div>
  );
};
