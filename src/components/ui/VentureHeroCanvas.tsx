'use client';

import React, { useRef, useEffect, useState } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  label: string;
  category: 'capital' | 'studio' | 'tech' | 'growth' | 'legal';
  size: number;
}

const VENTURE_NODES: { label: string; category: Node3D['category']; size: number }[] = [
  { label: 'Angel Syndicate', category: 'capital', size: 5.5 },
  { label: 'Engineering Studio', category: 'studio', size: 5.5 },
  { label: 'AI Inference Engine', category: 'tech', size: 5 },
  { label: 'SAFE Note Structuring', category: 'legal', size: 4.5 },
  { label: 'Pre-Seed Runway', category: 'capital', size: 5 },
  { label: 'Market Distribution', category: 'growth', size: 4.5 },
  { label: 'Clinical Telemetry', category: 'tech', size: 4.5 },
  { label: 'Clean Energy Grid', category: 'tech', size: 4.5 },
  { label: 'Treasury Rails', category: 'capital', size: 4.5 },
  { label: 'IP & Governance', category: 'legal', size: 4.5 },
  { label: 'GTM Scaling', category: 'growth', size: 4 },
  { label: 'Full-Stack Rust / TS', category: 'studio', size: 4.5 },
  { label: 'Venture Advisory', category: 'growth', size: 4 },
  { label: 'Cloud Architecture', category: 'studio', size: 4 },
];

export const VentureHeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const isInteracting = useRef(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const prevMousePos = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0.35, y: 0.5 });
  const targetRotation = useRef({ x: 0.35, y: 0.5 });
  const velocity = useRef({ x: 0.0018, y: 0.0035 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Generate 3D spherical positions using Fibonacci sphere distribution
    const count = VENTURE_NODES.length;
    const sphereRadius = 150;
    const nodes: Node3D[] = VENTURE_NODES.map((spec, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      return {
        x: sphereRadius * Math.sin(phi) * Math.cos(theta),
        y: sphereRadius * Math.sin(phi) * Math.sin(theta),
        z: sphereRadius * Math.cos(phi),
        label: spec.label,
        category: spec.category,
        size: spec.size,
      };
    });

    // Particle pulses flowing between nodes
    interface Pulse {
      fromIndex: number;
      toIndex: number;
      progress: number;
      speed: number;
    }
    const pulses: Pulse[] = [];
    for (let i = 0; i < 8; i++) {
      pulses.push({
        fromIndex: Math.floor(Math.random() * count),
        toIndex: Math.floor(Math.random() * count),
        progress: Math.random(),
        speed: 0.006 + Math.random() * 0.008,
      });
    }

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 480;
      height = rect.height || 440;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.resetTransform();
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Color palette tailored for venture tech
    const getCategoryColor = (cat: Node3D['category'], alpha: number) => {
      switch (cat) {
        case 'capital':
          return `rgba(59, 130, 246, ${alpha})`; // Electric Blue
        case 'studio':
          return `rgba(16, 185, 129, ${alpha})`; // Emerald Studio
        case 'tech':
          return `rgba(99, 102, 241, ${alpha})`; // Indigo Tech
        case 'growth':
          return `rgba(245, 158, 11, ${alpha})`; // Amber Growth
        case 'legal':
          return `rgba(168, 85, 247, ${alpha})`; // Purple Legal
        default:
          return `rgba(59, 130, 246, ${alpha})`;
      }
    };

    // 3D rotation math
    const rotateX = (y: number, z: number, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return { y: y * cos - z * sin, z: z * cos + y * sin };
    };

    const rotateY = (x: number, z: number, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return { x: x * cos + z * sin, z: z * cos - x * sin };
    };

    // Main render loop
    const render = () => {
      if (!isInteracting.current) {
        targetRotation.current.y += velocity.current.y;
        targetRotation.current.x += velocity.current.x * 0.5;
      }

      // Smooth damping toward target rotation
      rotation.current.x += (targetRotation.current.x - rotation.current.x) * 0.08;
      rotation.current.y += (targetRotation.current.y - rotation.current.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const fov = 380;
      const cx = width / 2;
      const cy = height / 2;

      // Project nodes to 2D
      const projectedNodes = nodes.map((node, index) => {
        const ry = rotateY(node.x, node.z, rotation.current.y);
        const rx = rotateX(node.y, ry.z, rotation.current.x);

        const zDist = rx.z + fov;
        const scale = fov / Math.max(zDist, 1);
        const px = cx + ry.x * scale;
        const py = cy + rx.y * scale;

        return {
          index,
          orig: node,
          px,
          py,
          pz: rx.z,
          scale,
        };
      });

      // Sort by depth (z) for correct rendering order
      projectedNodes.sort((a, b) => a.pz - b.pz);

      // Draw subtle orbital halo in the background
      ctx.save();
      const haloGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 180);
      haloGrad.addColorStop(0, 'rgba(59, 130, 246, 0.08)');
      haloGrad.addColorStop(0.6, 'rgba(15, 82, 186, 0.03)');
      haloGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // 1. Draw 3D Connecting Wireframe Edges
      const maxDist = sphereRadius * 1.05;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDist) {
            const p1 = projectedNodes.find((p) => p.index === i);
            const p2 = projectedNodes.find((p) => p.index === j);
            if (!p1 || !p2) continue;

            const avgZ = (p1.pz + p2.pz) / 2;
            const normalizedZ = (avgZ + sphereRadius) / (sphereRadius * 2); // 0 to 1
            const alpha = Math.max(0.04, normalizedZ * 0.35);

            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
            ctx.lineWidth = Math.max(0.8, normalizedZ * 1.5);
            ctx.stroke();
          }
        }
      }

      // 2. Draw Traveling Data Pulses
      pulses.forEach((pulse) => {
        pulse.progress += pulse.speed;
        if (pulse.progress >= 1) {
          pulse.progress = 0;
          pulse.fromIndex = Math.floor(Math.random() * count);
          pulse.toIndex = Math.floor(Math.random() * count);
        }

        const p1 = projectedNodes.find((p) => p.index === pulse.fromIndex);
        const p2 = projectedNodes.find((p) => p.index === pulse.toIndex);
        if (!p1 || !p2) return;

        const pulseX = p1.px + (p2.px - p1.px) * pulse.progress;
        const pulseY = p1.py + (p2.py - p1.py) * pulse.progress;
        const pulseZ = p1.pz + (p2.pz - p1.pz) * pulse.progress;
        const normZ = (pulseZ + sphereRadius) / (sphereRadius * 2);

        if (normZ > 0.3) {
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, 2.2 * normZ, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, normZ * 1.2)})`;
          ctx.shadowColor = '#60A5FA';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // 3. Draw Nodes with 3D Depth Lighting
      projectedNodes.forEach((item) => {
        const normZ = (item.pz + sphereRadius) / (sphereRadius * 2); // 0 (back) to 1 (front)
        const alpha = Math.max(0.2, normZ);
        const radius = Math.max(2, item.orig.size * item.scale * 0.85);

        // Ambient outer glow for front nodes
        if (normZ > 0.5) {
          ctx.beginPath();
          ctx.arc(item.px, item.py, radius * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = getCategoryColor(item.orig.category, 0.15 * normZ);
          ctx.fill();
        }

        // Main node circle
        ctx.beginPath();
        ctx.arc(item.px, item.py, radius, 0, Math.PI * 2);
        ctx.fillStyle = getCategoryColor(item.orig.category, alpha);
        ctx.fill();

        // High-contrast bright specular core
        ctx.beginPath();
        ctx.arc(item.px, item.py, radius * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.fill();

        // Node Label (Visible for front-facing nodes)
        if (normZ > 0.45) {
          const fontSize = Math.max(9, Math.min(11, 10 * item.scale));
          ctx.font = `600 ${fontSize}px var(--font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)`;
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, (normZ - 0.3) * 1.5)})`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';

          // Backdrop badge for crisp legibility
          const text = item.orig.label;
          const textMetrics = ctx.measureText(text);
          const badgeWidth = textMetrics.width + 10;
          const badgeHeight = fontSize + 8;
          const badgeX = item.px + radius + 4;
          const badgeY = item.py - badgeHeight / 2;

          ctx.save();
          ctx.fillStyle = `rgba(13, 19, 31, ${Math.min(0.85, normZ * 0.9)})`;
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.18, normZ * 0.25)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(badgeX, badgeY, badgeWidth, badgeHeight, 4);
          } else {
            ctx.rect(badgeX, badgeY, badgeWidth, badgeHeight);
          }
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = `rgba(241, 245, 249, ${Math.min(0.95, normZ * 1.1)})`;
          ctx.fillText(text, badgeX + 5, item.py);
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Interactive mouse / touch drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isInteracting.current = true;
    prevMousePos.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteracting.current) {
      // Subtle mouse tilt when hovering
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetRotation.current.y += relX * 0.008;
      targetRotation.current.x -= relY * 0.008;
      return;
    }

    const deltaX = e.clientX - prevMousePos.current.x;
    const deltaY = e.clientY - prevMousePos.current.y;
    prevMousePos.current = { x: e.clientX, y: e.clientY };

    targetRotation.current.y += deltaX * 0.008;
    targetRotation.current.x -= deltaY * 0.008;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isInteracting.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      ref={containerRef}
      className="venture-3d-canvas-wrapper"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      title="Drag to orbit the 3D Venture Constellation"
      role="region"
      aria-label="Interactive 3D Venture Constellation Network"
    >
      <canvas ref={canvasRef} className="venture-3d-canvas" />

      {/* Floating 3D Telemetry HUD Pill */}
      <div className="venture-3d-hud-pill">
        <span className="venture-hud-pulse" />
        <span className="venture-hud-text">3D Venture Constellation &middot; Drag to Orbit</span>
      </div>
    </div>
  );
};
