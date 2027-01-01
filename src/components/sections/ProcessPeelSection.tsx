'use client';

import React, { useEffect, useId, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STEPS } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';
import './ProcessPeelSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Must mirror the pinned-layout media query in ProcessPeelSection.css */
const DESKTOP_QUERY = '(min-width: 900px) and (min-height: 600px)';
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

const VIEW_W = 1000;
const VIEW_H = 600;
const PEEL_ANGLE = (38 * Math.PI) / 180;
const NX = Math.cos(PEEL_ANGLE);
const NY = Math.sin(PEEL_ANGLE);
const MAX_D = VIEW_W * NX + VIEW_H * NY;
const CURVE_SEGMENTS = 10;

type StepVisual = {
  paper: string;
  underside: string;
  accent: string;
  tilt: number;
  tag: string;
  deliverable: string;
};

const STEP_VISUALS: StepVisual[] = [
  {
    paper: '#fbf6ea',
    underside: '#efe4cb',
    accent: '#d24b3e',
    tilt: -0.7,
    tag: '48-Hour Response',
    deliverable: 'Mutual NDA & Encrypted Concept Brief',
  },
  {
    paper: '#f5efe0',
    underside: '#e7dcc2',
    accent: '#b93f33',
    tilt: 0.55,
    tag: '5-Day Diligence',
    deliverable: 'Feasibility Scorecard & MVP Blueprint',
  },
  {
    paper: '#eef3f6',
    underside: '#dce5ec',
    accent: '#285a84',
    tilt: -0.45,
    tag: 'Syndicate + Studio',
    deliverable: 'Aligned Investors, Tech Studio & Mentors',
  },
  {
    paper: '#f9ece5',
    underside: '#ebd7cc',
    accent: '#d24b3e',
    tilt: 0.5,
    tag: 'Milestone Sprints',
    deliverable: 'Production MVP & Verified Releases',
  },
  {
    paper: '#edf3ea',
    underside: '#dde8d8',
    accent: '#2f6b44',
    tilt: 0,
    tag: 'Market Launch',
    deliverable: 'Go-To-Market Growth & Follow-On Round',
  },
];

const STEP_ART: Record<number, React.ReactNode> = {
  1: (
    <svg className="pcs-art-svg" viewBox="0 0 120 96" aria-hidden="true">
      <rect className="pcs-art-svg__soft" x="22" y="16" width="76" height="64" rx="6" />
      <rect x="22" y="16" width="76" height="64" rx="6" />
      <path d="M22 28l38 25 38-25" />
      <path d="M40 58h40M40 67h26" />
      <circle cx="88" cy="24" r="9" fill="#fbf6ea" />
      <path d="M84 24l3 3 5-5" />
    </svg>
  ),
  2: (
    <svg className="pcs-art-svg" viewBox="0 0 120 96" aria-hidden="true">
      <rect className="pcs-art-svg__soft" x="18" y="14" width="62" height="68" rx="4" />
      <rect x="18" y="14" width="62" height="68" rx="4" />
      <path d="M30 30h34M30 42h24M30 54h28M30 66h18" />
      <circle cx="80" cy="54" r="18" fill="#f5efe0" />
      <circle cx="80" cy="54" r="18" />
      <path d="M93 67l13 13" strokeWidth="2.6" />
      <path d="M73 54l5 5 9-10" />
    </svg>
  ),
  3: (
    <svg className="pcs-art-svg" viewBox="0 0 120 96" aria-hidden="true">
      <circle className="pcs-art-svg__soft" cx="34" cy="34" r="14" />
      <circle className="pcs-art-svg__soft" cx="86" cy="34" r="14" />
      <circle className="pcs-art-svg__soft" cx="60" cy="70" r="14" />
      <path d="M46 40l14 18M74 40L60 58M48 34h24" />
      <circle cx="34" cy="34" r="14" />
      <circle cx="86" cy="34" r="14" />
      <circle cx="60" cy="70" r="14" />
      <circle cx="60" cy="58" r="4" fill="#eef3f6" />
    </svg>
  ),
  4: (
    <svg className="pcs-art-svg" viewBox="0 0 120 96" aria-hidden="true">
      <rect className="pcs-art-svg__soft" x="16" y="18" width="88" height="60" rx="6" />
      <rect x="16" y="18" width="88" height="60" rx="6" />
      <path d="M16 32h88" />
      <circle cx="26" cy="25" r="2" />
      <circle cx="34" cy="25" r="2" />
      <path d="M43 47l-9 8 9 8M77 47l9 8-9 8M64 43l-8 24" />
    </svg>
  ),
  5: (
    <svg className="pcs-art-svg" viewBox="0 0 120 96" aria-hidden="true">
      <path className="pcs-art-svg__soft" d="M20 74L48 52l16 10 34-38v50H20z" />
      <path d="M20 74h82" />
      <path d="M22 72l26-22 16 10 34-38" strokeWidth="2.2" />
      <path d="M84 22h14v14" strokeWidth="2.2" />
      <circle cx="48" cy="50" r="3.5" fill="#edf3ea" />
      <circle cx="64" cy="60" r="3.5" fill="#edf3ea" />
      <circle cx="98" cy="22" r="4" fill="#edf3ea" />
    </svg>
  ),
};

interface Point {
  x: number;
  y: number;
}

interface PeelGeometry {
  clipPathD: string;
  flapD: string;
  shadowD: string;
  gx1: number;
  gy1: number;
  gx2: number;
  gy2: number;
  flapOpacity: number;
}

function fmt(n: number): string {
  return n.toFixed(2);
}

function fmtNorm(x: number, y: number): string {
  return `${(x / VIEW_W).toFixed(4)},${(y / VIEW_H).toFixed(4)}`;
}

/**
 * Computes an organic, curved paper-peel boundary from top-left (0,0) toward
 * bottom-right (VIEW_W, VIEW_H), plus the reflected curled-back paper flap
 * and its cast shadow.
 */
function computePeelGeometry(p: number): PeelGeometry {
  if (p <= 0.001) {
    return {
      clipPathD: 'M0,0 L1,0 L1,1 L0,1 Z',
      flapD: '',
      shadowD: '',
      gx1: 0,
      gy1: 0,
      gx2: 100,
      gy2: 100,
      flapOpacity: 0,
    };
  }

  if (p >= 0.999) {
    return {
      clipPathD: 'M1,1 L1,1 L1,1 Z',
      flapD: '',
      shadowD: '',
      gx1: VIEW_W,
      gy1: VIEW_H,
      gx2: VIEW_W,
      gy2: VIEW_H,
      flapOpacity: 0,
    };
  }

  const d = p * MAX_D * 1.02;

  // Upper-right intersection A (top edge or right edge)
  const xTop = d / NX;
  let A: Point;
  let aEdge: 'top' | 'right';
  if (xTop <= VIEW_W) {
    A = { x: Math.max(0, xTop), y: 0 };
    aEdge = 'top';
  } else {
    A = { x: VIEW_W, y: Math.min(VIEW_H, Math.max(0, (d - VIEW_W * NX) / NY)) };
    aEdge = 'right';
  }

  // Lower-left intersection B (left edge or bottom edge)
  const yLeft = d / NY;
  let B: Point;
  let bEdge: 'left' | 'bottom';
  if (yLeft <= VIEW_H) {
    B = { x: 0, y: Math.max(0, yLeft) };
    bEdge = 'left';
  } else {
    B = { x: Math.min(VIEW_W, Math.max(0, (d - VIEW_H * NY) / NX)), y: VIEW_H };
    bEdge = 'bottom';
  }

  // Curved organic peel boundary from A to B
  const curvePts: Point[] = [];
  const bowAmp = -24 * Math.sin(Math.PI * p);
  for (let i = 0; i <= CURVE_SEGMENTS; i++) {
    const t = i / CURVE_SEGMENTS;
    const bx = A.x + (B.x - A.x) * t;
    const by = A.y + (B.y - A.y) * t;
    const env = Math.sin(Math.PI * t);
    const ripple = 8 * Math.sin(Math.PI * 3 * t + p * 4.5);
    const offset = env * (bowAmp + ripple);
    curvePts.push({
      x: bx + NX * offset,
      y: by + NY * offset,
    });
  }

  // 1. Intact card clipPath (normalized 0..1 for objectBoundingBox)
  const clipParts: string[] = [`M${fmtNorm(B.x, B.y)}`];
  for (let i = CURVE_SEGMENTS - 1; i >= 0; i--) {
    clipParts.push(`L${fmtNorm(curvePts[i].x, curvePts[i].y)}`);
  }
  if (aEdge === 'top') clipParts.push('L1,0');
  clipParts.push('L1,1');
  if (bEdge === 'left') clipParts.push('L0,1');
  clipParts.push('Z');
  const clipPathD = clipParts.join(' ');

  // 2. Peeled corners reflected across the peel line with 3D curl foreshortening
  const peeledCorners: Point[] = [];
  if (bEdge === 'bottom') peeledCorners.push({ x: 0, y: VIEW_H });
  peeledCorners.push({ x: 0, y: 0 });
  if (aEdge === 'right') peeledCorners.push({ x: VIEW_W, y: 0 });

  const foreshorten = 0.84 - 0.12 * p;
  const reflected = peeledCorners.map((q) => {
    const signedDist = q.x * NX + q.y * NY - d;
    return {
      x: q.x - (1 + foreshorten) * signedDist * NX,
      y: q.y - (1 + foreshorten) * signedDist * NY,
    };
  });

  const flapParts: string[] = [`M${fmt(curvePts[0].x)},${fmt(curvePts[0].y)}`];
  for (let i = 1; i <= CURVE_SEGMENTS; i++) {
    flapParts.push(`L${fmt(curvePts[i].x)},${fmt(curvePts[i].y)}`);
  }
  for (const r of reflected) {
    flapParts.push(`L${fmt(r.x)},${fmt(r.y)}`);
  }
  flapParts.push('Z');
  const flapD = flapParts.join(' ');

  // 3. Cast shadow beneath the curled flap
  const sx = NX * 14 + 4;
  const sy = NY * 14 + 8;
  const shadowParts: string[] = [`M${fmt(curvePts[0].x + sx * 0.25)},${fmt(curvePts[0].y + sy * 0.25)}`];
  for (let i = 1; i <= CURVE_SEGMENTS; i++) {
    shadowParts.push(`L${fmt(curvePts[i].x + sx * 0.25)},${fmt(curvePts[i].y + sy * 0.25)}`);
  }
  for (const r of reflected) {
    shadowParts.push(`L${fmt(r.x + sx)},${fmt(r.y + sy)}`);
  }
  shadowParts.push('Z');
  const shadowD = shadowParts.join(' ');

  // 4. Cylindrical gradient vector perpendicular to the peel crease
  const midX = (A.x + B.x) * 0.5;
  const midY = (A.y + B.y) * 0.5;
  let maxExtent = 48;
  for (const r of reflected) {
    const ext = (r.x - midX) * NX + (r.y - midY) * NY;
    if (ext > maxExtent) maxExtent = ext;
  }

  // Smooth fade only in the final 10% as the detached seal clears the bottom-right corner
  const flapOpacity = p < 0.04 ? p / 0.04 : p > 0.9 ? Math.max(0, (1 - p) / 0.1) : 1;

  return {
    clipPathD,
    flapD,
    shadowD,
    gx1: midX,
    gy1: midY,
    gx2: midX + NX * maxExtent,
    gy2: midY + NY * maxExtent,
    flapOpacity,
  };
}

export const ProcessPeelSection: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const layers = gsap.utils.toArray<HTMLElement>('.pcs-layer', section);
    const railItems = gsap.utils.toArray<HTMLElement>('.pcs-rail__item', section);
    const peelableCount = PROCESS_STEPS.length - 1; // Exactly 4 cards peel; Step 5 NEVER peels.

    const cachedLayers = layers.map((layer) => ({
      sheet: layer.querySelector<HTMLElement>('.pcs-sheet'),
      flapSvg: layer.querySelector<SVGSVGElement>('.pcs-flap-svg'),
      clipPath: layer.querySelector<SVGPathElement>('.pcs-clip-path'),
      flapPath: layer.querySelector<SVGPathElement>('.pcs-flap-path'),
      shadowPath: layer.querySelector<SVGPathElement>('.pcs-shadow-path'),
      grad: layer.querySelector<SVGLinearGradientElement>('.pcs-flap-grad'),
      lastProgress: -1,
    }));

    const applyPeel = (index: number, progress: number) => {
      const cached = cachedLayers[index];
      if (!cached) return;
      if (cached.lastProgress === progress) return;
      cached.lastProgress = progress;

      const { sheet, flapSvg, clipPath, flapPath, shadowPath, grad } = cached;
      const isIdle = progress <= 0.001;
      const isDone = progress >= 0.999;

      if (sheet) {
        sheet.style.clipPath = !isIdle ? `url(#pcs-clip-${uid}-${index})` : '';
        sheet.style.visibility = isDone ? 'hidden' : 'visible';
      }

      if (flapSvg) {
        flapSvg.style.visibility = isIdle || isDone ? 'hidden' : 'visible';
      }

      if (isIdle || isDone) return;

      const geom = computePeelGeometry(progress);

      if (clipPath) {
        clipPath.setAttribute('d', geom.clipPathD);
      }
      if (flapPath) {
        flapPath.setAttribute('d', geom.flapD);
        flapPath.style.opacity = String(geom.flapOpacity);
      }
      if (shadowPath) {
        shadowPath.setAttribute('d', geom.shadowD);
        shadowPath.style.opacity = String(geom.flapOpacity * 0.9);
      }
      if (grad) {
        grad.setAttribute('x1', fmt(geom.gx1));
        grad.setAttribute('y1', fmt(geom.gy1));
        grad.setAttribute('x2', fmt(geom.gx2));
        grad.setAttribute('y2', fmt(geom.gy2));
      }
    };

    let lastActiveIdx = -1;
    const updateRail = (proxies: { p: number }[]) => {
      let activeIdx = peelableCount; // Default to Step 5 once all 4 are peeled
      for (let i = 0; i < peelableCount; i++) {
        if (proxies[i].p < 0.65) {
          activeIdx = i;
          break;
        }
      }
      if (activeIdx === lastActiveIdx) return;
      lastActiveIdx = activeIdx;
      railItems.forEach((item, idx) => {
        item.classList.toggle('is-active', idx === activeIdx);
        item.classList.toggle('is-peeled', idx < activeIdx);
      });
    };

    const mm = gsap.matchMedia(section);

    mm.add({ desktop: DESKTOP_QUERY, motion: MOTION_QUERY }, (ctx) => {
      const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };

      // Ensure clean initial state
      for (let i = 0; i < peelableCount; i++) {
        applyPeel(i, 0);
      }

      if (!motion) return;

      const proxies = Array.from({ length: peelableCount }, () => ({ p: 0 }));
      updateRail(proxies);

      const scrollFactor = desktop ? 3.2 : 2.2;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * scrollFactor)}`,
          pin: stage,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: () => updateRail(proxies),
        },
      });

      // 4 sequential peels: 1->2, 2->3, 3->4, 4->5 (Step 5 never peels)
      for (let i = 0; i < peelableCount; i++) {
        tl.to(proxies[i], {
          p: 1,
          duration: 1,
          ease: 'power1.inOut',
          onUpdate: () => applyPeel(i, proxies[i].p),
        });

        // Brief readability pause after each card is revealed (except after Step 4, which gets the final hold)
        if (i < peelableCount - 1) {
          tl.to({}, { duration: 0.25 });
        }
      }

      // Hold Step 5 completely intact before releasing the pinned section
      tl.to({}, { duration: 0.85 });
    });

    return () => {
      for (let i = 0; i < peelableCount; i++) {
        applyPeel(i, 0);
      }
      mm.revert();
    };
  }, [uid]);

  return (
    <section
      ref={sectionRef}
      className="pcs"
      id="process"
      aria-labelledby="pcs-title"
    >
      <div ref={stageRef} className="pcs-stage">
        <header className="pcs-head">
          <div className="pcs-head__copy">
            <SectionIndex>PROCESS</SectionIndex>
            <h2 id="pcs-title" className="pcs-head__title">
              How it works
            </h2>
            <p className="pcs-head__sub">
              A five-stage process from initial idea submission to funded company.
            </p>
          </div>
        </header>

        <div className="pcs-workspace">
          {/* Desktop step progress rail */}
          <ol className="pcs-rail" aria-label="Process stages">
            {PROCESS_STEPS.map((step, i) => (
              <li
                key={step.step}
                className={`pcs-rail__item${i === 0 ? ' is-active' : ''}`}
              >
                <span className="pcs-rail__num">{String(step.step).padStart(2, '0')}</span>
                <span className="pcs-rail__title">{step.title}</span>
              </li>
            ))}
            <li className="pcs-rail__hint" aria-hidden="true">
              Scroll to peel each layer
            </li>
          </ol>

          {/* 5-Layer Stacked Paper Deck */}
          <div className="pcs-deck-wrap">
            <ol className="pcs-deck" role="list">
              {PROCESS_STEPS.map((step, i) => {
                const visual = STEP_VISUALS[i % STEP_VISUALS.length];
                const isFinal = i === PROCESS_STEPS.length - 1;
                const zIndex = PROCESS_STEPS.length - i;
                const clipId = `pcs-clip-${uid}-${i}`;
                const gradId = `pcs-grad-${uid}-${i}`;

                return (
                  <li
                    key={step.step}
                    className="pcs-layer"
                    style={
                      {
                        zIndex,
                        '--paper': visual.paper,
                        '--accent': visual.accent,
                        '--tilt': `${visual.tilt}deg`,
                      } as React.CSSProperties
                    }
                  >
                    <article className="pcs-sheet">
                      <div className="pcs-sheet__body">
                        <div className="pcs-sheet__text">
                          <h3 className="pcs-sheet__title">{step.title}</h3>
                          <p className="pcs-sheet__desc">{step.description}</p>
                        </div>

                        <div className="pcs-sheet__art">
                          {STEP_ART[step.step]}
                        </div>
                      </div>

                      <div className="pcs-sheet__foot">
                        <div className="pcs-sheet__pips" aria-hidden="true">
                          {PROCESS_STEPS.map((s) => (
                            <span
                              key={s.step}
                              className={`pcs-pip${s.step === step.step ? ' pcs-pip--active' : ''}`}
                            />
                          ))}
                        </div>
                      </div>
                    </article>

                    {/* Only Steps 1–4 have clip-path + curled flap SVG; Step 5 is never peeled */}
                    {!isFinal && (
                      <svg
                        className="pcs-flap-svg"
                        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <defs>
                          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                            <path className="pcs-clip-path" d="M0,0 L1,0 L1,1 L0,1 Z" />
                          </clipPath>

                          <linearGradient
                            id={gradId}
                            className="pcs-flap-grad"
                            gradientUnits="userSpaceOnUse"
                            x1="0"
                            y1="0"
                            x2="100"
                            y2="100"
                          >
                            <stop offset="0%" stopColor="rgb(95, 70, 40)" stopOpacity="0.28" />
                            <stop offset="16%" stopColor="#fffdf7" stopOpacity="0.96" />
                            <stop offset="52%" stopColor={visual.underside} stopOpacity="1" />
                            <stop offset="100%" stopColor={visual.paper} stopOpacity="0.95" />
                          </linearGradient>
                        </defs>

                        <path
                          className="pcs-shadow-path"
                          d=""
                          fill="rgba(45, 28, 10, 0.14)"
                          style={{ opacity: 0 }}
                        />
                        <path
                          className="pcs-flap-path"
                          d=""
                          fill={`url(#${gradId})`}
                          stroke="rgba(85, 62, 32, 0.22)"
                          strokeWidth="1.5"
                          style={{ opacity: 0 }}
                        />
                      </svg>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessPeelSection;
