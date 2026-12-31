'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { buildHeadingStrokes, PositionedStroke } from './aboutHandwritingGlyphs';
import './AboutHandwritingSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Must mirror reduced-motion media query in AboutHandwritingSection.css */
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

const VIEW_W = 248;
const VIEW_H = 104;
const PARK_POS = { x: 232, y: 86 };
const PARK_ANGLE = 46;

type PaperSpec = {
  id: string;
  index: string;
  tag: string;
  title: string;
  lines: string[];
  description: string;
  paper: string;
  ink: string;
  penBody: string;
  penCap: string;
  tilt: number;
  tapeColor: string;
  tapeTilt: number;
  ruling: 'lined' | 'grid';
  writeRange: [number, number];
  typeRange: [number, number];
};

const ABOUT_PAPERS: PaperSpec[] = [
  {
    id: 'capital',
    index: '01',
    tag: 'Capital',
    title: 'Early Capital Access',
    lines: ['Early Capital', 'Access'],
    description:
      'Connecting founders directly with angel syndicates and micro-funds that evaluate concepts on merit.',
    paper: '#fbf6ea',
    ink: '#b93f33',
    penBody: '#d24b3e',
    penCap: '#9c3127',
    tilt: -1.3,
    tapeColor: 'rgba(243, 223, 158, 0.72)',
    tapeTilt: -4,
    ruling: 'lined',
    writeRange: [0.11, 0.615],
    typeRange: [0.66, 0.9],
  },
  {
    id: 'technical',
    index: '02',
    tag: 'Engineering',
    title: 'Technical Development',
    lines: ['Technical', 'Development'],
    description:
      'Pairing non-technical domain experts with established software studios that build secure web, mobile, and AI apps.',
    paper: '#f2f5f7',
    ink: '#1f496d',
    penBody: '#285a84',
    penCap: '#183a56',
    tilt: 0.9,
    tapeColor: 'rgba(218, 232, 240, 0.75)',
    tapeTilt: 3,
    ruling: 'grid',
    writeRange: [0.11, 0.635],
    typeRange: [0.675, 0.925],
  },
  {
    id: 'operational',
    index: '03',
    tag: 'Advisory',
    title: 'Operational Guidance',
    lines: ['Operational', 'Guidance'],
    description:
      'Providing direct advisory from exited founders and industry veterans who have built companies in your vertical.',
    paper: '#f3f5ed',
    ink: '#245535',
    penBody: '#2f6b44',
    penCap: '#1e472d',
    tilt: -0.8,
    tapeColor: 'rgba(222, 234, 211, 0.74)',
    tapeTilt: -2.5,
    ruling: 'lined',
    writeRange: [0.11, 0.625],
    typeRange: [0.69, 0.94],
  },
];

interface Point2D {
  x: number;
  y: number;
}

type Segment =
  | {
      type: 'draw';
      strokeIdx: number;
      len: number;
      tStart: number;
      tEnd: number;
    }
  | {
      type: 'travel';
      afterStrokeIdx: number;
      pFrom: Point2D;
      pTo: Point2D;
      dist: number;
      tStart: number;
      tEnd: number;
    };

interface StrokeSample {
  x: number;
  y: number;
  angle: number;
}

interface MeasuredPaper {
  strokes: {
    el: SVGPathElement;
    len: number;
    pStart: Point2D;
    pEnd: Point2D;
    samples: StrokeSample[];
  }[];
  segments: Segment[];
  firstPt: Point2D;
  lastPt: Point2D;
  penEl: SVGGElement;
  shadowEl: SVGGElement;
  typedEl: HTMLSpanElement;
  caretEl: HTMLSpanElement;
  lastOffsets: number[];
  lastOpacities: number[];
  lastCharCount: number;
  lastTyping: boolean;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const AboutHandwritingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const strokePathRefs = useRef<Array<Array<SVGPathElement | null>>>([[], [], []]);
  const penRefs = useRef<Array<SVGGElement | null>>([null, null, null]);
  const shadowRefs = useRef<Array<SVGGElement | null>>([null, null, null]);
  const typedRefs = useRef<Array<HTMLSpanElement | null>>([null, null, null]);
  const caretRefs = useRef<Array<HTMLSpanElement | null>>([null, null, null]);

  const paperStrokes = useMemo<PositionedStroke[][]>(
    () =>
      ABOUT_PAPERS.map((paper, idx) =>
        buildHeadingStrokes(paper.lines, { seedOffset: idx * 17 + 3 })
      ),
    []
  );

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const measuredPapers: Array<MeasuredPaper | null> = ABOUT_PAPERS.map((_, paperIdx) => {
      const rawPaths = strokePathRefs.current[paperIdx].filter(
        (el): el is SVGPathElement => el !== null
      );
      const penEl = penRefs.current[paperIdx];
      const shadowEl = shadowRefs.current[paperIdx];
      const typedEl = typedRefs.current[paperIdx];
      const caretEl = caretRefs.current[paperIdx];

      if (!rawPaths.length || !penEl || !shadowEl || !typedEl || !caretEl) {
        return null;
      }

      const strokes = rawPaths.map((el) => {
        const len = Math.max(el.getTotalLength(), 1);
        const p0 = el.getPointAtLength(0);
        const p1 = el.getPointAtLength(len);
        const eps = Math.min(2.2, len * 0.15);
        const sampleCount = Math.max(2, Math.min(48, Math.ceil(len / 3)));
        const samples: StrokeSample[] = new Array(sampleCount + 1);
        for (let k = 0; k <= sampleCount; k++) {
          const dLen = (k / sampleCount) * len;
          const pt = el.getPointAtLength(dLen);
          const pA = el.getPointAtLength(Math.max(0, dLen - eps));
          const pB = el.getPointAtLength(Math.min(len, dLen + eps));
          const dx = pB.x - pA.x;
          const dy = pB.y - pA.y;
          const mag = Math.hypot(dx, dy) || 1;
          samples[k] = {
            x: pt.x,
            y: pt.y,
            angle: 34 + (dx / mag) * 12 + (dy / mag) * 7,
          };
        }
        el.style.strokeDasharray = `${len.toFixed(2)} ${(len + 4).toFixed(2)}`;
        return {
          el,
          len,
          pStart: { x: p0.x, y: p0.y },
          pEnd: { x: p1.x, y: p1.y },
          samples,
        };
      });

      const rawSegments: Array<
        | { type: 'draw'; strokeIdx: number; len: number; weight: number }
        | {
            type: 'travel';
            afterStrokeIdx: number;
            pFrom: Point2D;
            pTo: Point2D;
            dist: number;
            weight: number;
          }
      > = [];

      let totalWeight = 0;

      strokes.forEach((s, idx) => {
        const drawWeight = Math.max(s.len, 8);
        rawSegments.push({ type: 'draw', strokeIdx: idx, len: s.len, weight: drawWeight });
        totalWeight += drawWeight;

        if (idx < strokes.length - 1) {
          const next = strokes[idx + 1];
          const dist = Math.hypot(next.pStart.x - s.pEnd.x, next.pStart.y - s.pEnd.y);
          const travelWeight = Math.min(18, Math.max(4, dist * 0.42));
          rawSegments.push({
            type: 'travel',
            afterStrokeIdx: idx,
            pFrom: s.pEnd,
            pTo: next.pStart,
            dist,
            weight: travelWeight,
          });
          totalWeight += travelWeight;
        }
      });

      let acc = 0;
      const segments: Segment[] = rawSegments.map((seg) => {
        const tStart = acc / totalWeight;
        acc += seg.weight;
        const tEnd = acc / totalWeight;
        if (seg.type === 'draw') {
          return { type: 'draw', strokeIdx: seg.strokeIdx, len: seg.len, tStart, tEnd };
        }
        return {
          type: 'travel',
          afterStrokeIdx: seg.afterStrokeIdx,
          pFrom: seg.pFrom,
          pTo: seg.pTo,
          dist: seg.dist,
          tStart,
          tEnd,
        };
      });

      return {
        strokes,
        segments,
        firstPt: strokes[0].pStart,
        lastPt: strokes[strokes.length - 1].pEnd,
        penEl,
        shadowEl,
        typedEl,
        caretEl,
        lastOffsets: strokes.map(() => -1),
        lastOpacities: strokes.map(() => -1),
        lastCharCount: -1,
        lastTyping: false,
      };
    });

    const setStrokeState = (
      m: MeasuredPaper,
      idx: number,
      offset: number,
      opacity: number
    ) => {
      const roundedOffset = Math.round(offset * 100) / 100;
      const roundedOpacity = Math.round(opacity * 100) / 100;
      if (m.lastOffsets[idx] !== roundedOffset) {
        m.strokes[idx].el.style.strokeDashoffset = String(roundedOffset);
        m.lastOffsets[idx] = roundedOffset;
      }
      if (m.lastOpacities[idx] !== roundedOpacity) {
        m.strokes[idx].el.style.opacity = String(roundedOpacity);
        m.lastOpacities[idx] = roundedOpacity;
      }
    };

    const setPenTransform = (
      m: MeasuredPaper,
      x: number,
      y: number,
      angle: number,
      scale: number,
      opacity: number,
      lift: number
    ) => {
      m.penEl.setAttribute(
        'transform',
        `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${scale.toFixed(3)})`
      );
      m.penEl.style.opacity = opacity.toFixed(3);

      const shadowDx = 2 + lift * 12;
      const shadowDy = 2.5 + lift * 14;
      const shadowScale = 1 + lift * 0.28;
      const shadowOpacity = opacity * (0.28 - lift * 0.14);
      m.shadowEl.setAttribute(
        'transform',
        `translate(${(x + shadowDx).toFixed(2)}, ${(y + shadowDy).toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${shadowScale.toFixed(3)})`
      );
      m.shadowEl.style.opacity = Math.max(0, shadowOpacity).toFixed(3);
    };

    const setDescriptionProgress = (
      m: MeasuredPaper,
      fullDesc: string,
      globalP: number,
      [typeStart, typeEnd]: [number, number]
    ) => {
      const tp = clamp01((globalP - typeStart) / (typeEnd - typeStart));
      const charCount = Math.round(tp * fullDesc.length);
      const isTyping = charCount > 0 && charCount < fullDesc.length;

      if (m.lastCharCount !== charCount) {
        m.typedEl.textContent = fullDesc.slice(0, charCount);
        m.lastCharCount = charCount;
      }
      if (m.lastTyping !== isTyping) {
        m.caretEl.setAttribute('data-typing', isTyping ? 'true' : 'false');
        m.lastTyping = isTyping;
      }
    };

    const renderPaper = (paperIdx: number, globalP: number) => {
      const m = measuredPapers[paperIdx];
      const spec = ABOUT_PAPERS[paperIdx];
      if (!m) return;

      const [writeStart, writeEnd] = spec.writeRange;
      const parkEnd = writeEnd + 0.07;

      if (globalP <= writeStart) {
        // Phase 1 — Approach
        for (let i = 0; i < m.strokes.length; i++) {
          setStrokeState(m, i, m.strokes[i].len + 2, 0);
        }
        const t = clamp01(globalP / writeStart);
        const eased = easeOutCubic(t);
        const penOpacity = clamp01(globalP / 0.045);
        const x = lerp(m.firstPt.x + 52, m.firstPt.x, eased);
        const y = lerp(m.firstPt.y - 42, m.firstPt.y, eased);
        const angle = lerp(54, 34, eased);
        const lift = 1 - eased;
        setPenTransform(m, x, y, angle, 1 + lift * 0.06, penOpacity, lift);
      } else if (globalP <= writeEnd) {
        // Phase 2 — Simultaneous Handwriting
        const localP = clamp01((globalP - writeStart) / (writeEnd - writeStart));

        let activeSeg = m.segments[m.segments.length - 1];
        for (let i = 0; i < m.segments.length; i++) {
          if (localP <= m.segments[i].tEnd || i === m.segments.length - 1) {
            activeSeg = m.segments[i];
            break;
          }
        }

        const segSpan = Math.max(activeSeg.tEnd - activeSeg.tStart, 1e-5);
        const rawU = clamp01((localP - activeSeg.tStart) / segSpan);

        if (activeSeg.type === 'draw') {
          const activeIdx = activeSeg.strokeIdx;
          for (let i = 0; i < m.strokes.length; i++) {
            const s = m.strokes[i];
            if (i < activeIdx) {
              setStrokeState(m, i, 0, 1);
            } else if (i === activeIdx) {
              setStrokeState(m, i, s.len * (1 - rawU), 1);
            } else {
              setStrokeState(m, i, s.len + 2, 0);
            }
          }

          const s = m.strokes[activeIdx];
          const fIdx = rawU * (s.samples.length - 1);
          const i0 = Math.min(s.samples.length - 1, Math.floor(fIdx));
          const i1 = Math.min(s.samples.length - 1, i0 + 1);
          const frac = fIdx - i0;
          const s0 = s.samples[i0];
          const s1 = s.samples[i1];
          const px = lerp(s0.x, s1.x, frac);
          const py = lerp(s0.y, s1.y, frac);
          const angle = lerp(s0.angle, s1.angle, frac) + Math.sin(rawU * Math.PI) * 1.5;

          setPenTransform(m, px, py, angle, 1, 1, 0);
        } else {
          // Air-hop travel between consecutive strokes
          const afterIdx = activeSeg.afterStrokeIdx;
          for (let i = 0; i < m.strokes.length; i++) {
            const s = m.strokes[i];
            if (i <= afterIdx) {
              setStrokeState(m, i, 0, 1);
            } else {
              setStrokeState(m, i, s.len + 2, 0);
            }
          }

          const u = easeInOutCubic(rawU);
          const arcLift = Math.sin(Math.PI * u);
          const jumpHeight = Math.min(9, activeSeg.dist * 0.11);
          const x = lerp(activeSeg.pFrom.x, activeSeg.pTo.x, u);
          const y = lerp(activeSeg.pFrom.y, activeSeg.pTo.y, u) - arcLift * jumpHeight;
          const angle = 34 + arcLift * 9;
          const scale = 1 + 0.045 * arcLift;

          setPenTransform(m, x, y, angle, scale, 1, arcLift * 0.55);
        }
      } else {
        // Phase 3 & 4 & 5 — Reveal all strokes, lift & park pen
        for (let i = 0; i < m.strokes.length; i++) {
          setStrokeState(m, i, 0, 1);
        }

        const parkT = clamp01((globalP - writeEnd) / (parkEnd - writeEnd));
        const eased = easeInOutCubic(parkT);
        const arcLift = Math.sin(Math.PI * eased);
        const x = lerp(m.lastPt.x, PARK_POS.x, eased);
        const y = lerp(m.lastPt.y, PARK_POS.y, eased) - arcLift * 10;
        const angle = lerp(36, PARK_ANGLE, eased);
        const lift = arcLift * 0.75 + (1 - eased) * 0.1 + eased * 0.12;

        setPenTransform(m, x, y, angle, 1 + arcLift * 0.04, 1, lift);
      }

      // Phase 4 — Description typing (strictly starts after all headings finish)
      setDescriptionProgress(m, spec.description, globalP, spec.typeRange);
    };

    const renderAll = (globalP: number) => {
      const p = clamp01(globalP);
      for (let i = 0; i < ABOUT_PAPERS.length; i++) {
        renderPaper(i, p);
      }
    };

    const resetToStaticCompleted = () => {
      delete section.dataset.ahwMotion;
      const slots = gsap.utils.toArray<HTMLElement>('.ahw-slot', section);
      gsap.set(slots, { clearProps: 'transform,opacity' });
      measuredPapers.forEach((m) => {
        if (!m) return;
        m.strokes.forEach((s) => {
          s.el.style.strokeDasharray = '';
          s.el.style.strokeDashoffset = '0';
          s.el.style.opacity = '1';
        });
        m.penEl.setAttribute(
          'transform',
          `translate(${PARK_POS.x}, ${PARK_POS.y}) rotate(${PARK_ANGLE}) scale(1)`
        );
        m.penEl.style.opacity = '1';
        m.shadowEl.setAttribute(
          'transform',
          `translate(${PARK_POS.x + 3.5}, ${PARK_POS.y + 4}) rotate(${PARK_ANGLE}) scale(1)`
        );
        m.shadowEl.style.opacity = '0.26';
        m.typedEl.textContent = '';
        m.caretEl.setAttribute('data-typing', 'false');
      });
    };

    let active = true;
    const mm = gsap.matchMedia(section);

    mm.add({ motion: MOTION_QUERY }, (ctx) => {
      const { motion } = ctx.conditions as { motion: boolean };

      if (!motion) {
        resetToStaticCompleted();
        return;
      }

      section.dataset.ahwMotion = 'active';
      renderAll(0);

      const slots = gsap.utils.toArray<HTMLElement>('.ahw-slot', section);
      gsap.set(slots, { y: 14, opacity: 0.85 });

      const proxy = { p: 0 };
      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => renderAll(0),
      });

      tl.to(
        slots,
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
        },
        0
      );

      tl.to(
        proxy,
        {
          p: 1,
          duration: 4.6,
          ease: 'none',
          onUpdate: () => renderAll(proxy.p),
        },
        0.12
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        end: 'bottom top',
        onEnter: () => tl.timeScale(1).play(),
        onEnterBack: () => tl.timeScale(1).play(),
        onLeaveBack: () => tl.timeScale(1.6).reverse(),
      });
    });

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      mm.revert();
      resetToStaticCompleted();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-local-reveal=""
      className="ahw"
      aria-labelledby="ahw-title"
    >
      <div className="ahw-stage">
        <header className="ahw-head">
          <div className="ahw-head__copy">
            <SectionIndex>ABOUT</SectionIndex>
            <h2 id="ahw-title" className="ahw-head__title">
              Why Fund the Idea Exists
            </h2>
          </div>
        </header>

        <div className="ahw-desk">
          {ABOUT_PAPERS.map((paper, paperIdx) => {
            const strokes = paperStrokes[paperIdx];
            return (
              <div
                key={paper.id}
                className="ahw-slot"
                style={
                  {
                    '--tilt': `${paper.tilt}deg`,
                    '--paper': paper.paper,
                    '--ink': paper.ink,
                    '--tape': paper.tapeColor,
                    '--tape-tilt': `${paper.tapeTilt}deg`,
                  } as React.CSSProperties
                }
              >
                <article className={`ahw-sheet ahw-sheet--${paper.ruling}`}>
                  <span className="ahw-tape" aria-hidden="true" />
                  <div className="ahw-sheet__surface" aria-hidden="true" />

                  <div className="ahw-sheet__heading-wrap">
                    <h3 className="ahw-sr-only">{paper.title}</h3>
                    <svg
                      className="ahw-handwriting-svg"
                      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                      aria-hidden="true"
                    >
                      {/* Faint archival baseline guide rules */}
                      <g className="ahw-guides">
                        <line x1="6" y1="38" x2="226" y2="38" />
                        <line x1="6" y1="82" x2="226" y2="82" />
                      </g>

                      {/* Progressive handwritten strokes */}
                      <g
                        className="ahw-strokes"
                        fill="none"
                        stroke={paper.ink}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {strokes.map((stroke, sIdx) => (
                          <path
                            key={stroke.id}
                            d={stroke.d}
                            ref={(el) => {
                              strokePathRefs.current[paperIdx][sIdx] = el;
                            }}
                          />
                        ))}
                      </g>

                      {/* Pen cast shadow beneath the floating instrument */}
                      <g
                        ref={(el) => {
                          shadowRefs.current[paperIdx] = el;
                        }}
                        className="ahw-pen-shadow"
                        transform={`translate(${PARK_POS.x + 3.5}, ${PARK_POS.y + 4}) rotate(${PARK_ANGLE}) scale(1)`}
                        style={{ opacity: 0.26 }}
                      >
                        <ellipse cx="0" cy="-36" rx="5.5" ry="42" fill="#2c2010" />
                      </g>

                      {/* Handcrafted stationery pen — nib tip strictly at (0, 0) */}
                      <g
                        ref={(el) => {
                          penRefs.current[paperIdx] = el;
                        }}
                        className="ahw-pen"
                        transform={`translate(${PARK_POS.x}, ${PARK_POS.y}) rotate(${PARK_ANGLE}) scale(1)`}
                      >
                        {/* Fountain / fineliner nib tip */}
                        <path
                          d="M 0 0 L -3.6 -9.5 L 3.6 -9.5 Z"
                          fill="#f4ead5"
                          stroke="#23201d"
                          strokeWidth="1.25"
                          strokeLinejoin="round"
                        />
                        <line
                          x1="0"
                          y1="-1"
                          x2="0"
                          y2="-6.5"
                          stroke="#23201d"
                          strokeWidth="0.9"
                          strokeLinecap="round"
                        />
                        <circle cx="0" cy="0" r="1.2" fill={paper.ink} />

                        {/* Metallic brass ferrule cone */}
                        <path
                          d="M -3.6 -9.5 L -5.2 -20 L 5.2 -20 L 3.6 -9.5 Z"
                          fill="#dfb86c"
                          stroke="#23201d"
                          strokeWidth="1.25"
                          strokeLinejoin="round"
                        />

                        {/* Grip collar */}
                        <rect
                          x="-5.4"
                          y="-32"
                          width="10.8"
                          height="12"
                          rx="1.5"
                          fill="#2f2b27"
                          stroke="#23201d"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="-5"
                          y1="-28"
                          x2="5"
                          y2="-28"
                          stroke="rgba(255,255,255,0.22)"
                          strokeWidth="0.9"
                        />
                        <line
                          x1="-5"
                          y1="-24"
                          x2="5"
                          y2="-24"
                          stroke="rgba(255,255,255,0.22)"
                          strokeWidth="0.9"
                        />

                        {/* Matte colored pen barrel */}
                        <path
                          d="M -5.4 -32 L -5.8 -74 L 5.8 -74 L 5.4 -32 Z"
                          fill={paper.penBody}
                          stroke="#23201d"
                          strokeWidth="1.3"
                          strokeLinejoin="round"
                        />
                        <line
                          x1="-2.4"
                          y1="-35"
                          x2="-2.6"
                          y2="-71"
                          stroke="rgba(255, 252, 242, 0.36)"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />

                        {/* Top cap & pocket clip */}
                        <path
                          d="M -5.8 -74 L -5.4 -84 C -5.4 -87.2, 5.4 -87.2, 5.4 -84 L 5.8 -74 Z"
                          fill={paper.penCap}
                          stroke="#23201d"
                          strokeWidth="1.3"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M 5.6 -76 L 8.3 -74.5 L 8.1 -50"
                          fill="none"
                          stroke="#dfb86c"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    </svg>
                  </div>

                  <p className="ahw-desc">
                    <span className="ahw-desc__static">{paper.description}</span>
                    <span className="ahw-desc__live" aria-hidden="true">
                      <span
                        ref={(el) => {
                          typedRefs.current[paperIdx] = el;
                        }}
                      />
                      <span
                        ref={(el) => {
                          caretRefs.current[paperIdx] = el;
                        }}
                        className="ahw-caret"
                        data-typing="false"
                      />
                    </span>
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutHandwritingSection;
