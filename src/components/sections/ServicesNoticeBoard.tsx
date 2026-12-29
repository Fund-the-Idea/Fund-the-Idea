'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';
import './ServicesNoticeBoard.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Must mirror the pinned-layout media query in ServicesNoticeBoard.css */
const DESKTOP_QUERY = '(min-width: 900px) and (min-height: 620px)';
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

/* Per-note look: paper colour, resting tilt, nudge inside its grid cell, pin colour.
   Purely visual — the copy itself comes from SERVICES. */
type NoteStyle = {
  paper: string;
  tilt: number;
  dx: string;
  dy: string;
  width: string;
  pin: 'red' | 'yellow' | 'ink' | 'green';
  pinX: string;
  /* Where the note flies in from, as fractions of the viewport */
  from: { x: number; y: number; r: number };
};

const NOTE_STYLES: NoteStyle[] = [
  { paper: '#fbf5e6', tilt: -2.4, dx: '-4%', dy: '2%', width: '90%', pin: 'red', pinX: '46%', from: { x: -0.42, y: -0.18, r: -14 } },
  { paper: '#fde49a', tilt: 1.8, dx: '2%', dy: '-3%', width: '86%', pin: 'ink', pinX: '54%', from: { x: 0.04, y: -0.62, r: 9 } },
  { paper: '#cfe6f2', tilt: -1.2, dx: '5%', dy: '4%', width: '92%', pin: 'yellow', pinX: '42%', from: { x: 0.46, y: -0.22, r: 13 } },
  { paper: '#fdc8b3', tilt: 2.6, dx: '-2%', dy: '-2%', width: '88%', pin: 'green', pinX: '58%', from: { x: -0.46, y: 0.32, r: 11 } },
  { paper: '#d6e7c8', tilt: -2, dx: '3%', dy: '3%', width: '91%', pin: 'red', pinX: '48%', from: { x: -0.04, y: 0.6, r: -10 } },
  { paper: '#f6eedc', tilt: 1.4, dx: '-3%', dy: '-1%', width: '87%', pin: 'ink', pinX: '52%', from: { x: 0.44, y: 0.3, r: -13 } },
];

/* Small hand-drawn icons, one per service id */
const ICONS: Record<string, React.ReactNode> = {
  funding: (
    <>
      <ellipse cx="20" cy="30" rx="11" ry="4" />
      <path d="M9 30v-5c0 2.2 4.9 4 11 4s11-1.8 11-4v5" />
      <path d="M9 25v-5c0 2.2 4.9 4 11 4s11-1.8 11-4v5" />
      <ellipse cx="20" cy="20" rx="11" ry="4" />
      <path d="M32 12c2-4 5-5 7-4-1 3-3 5-7 4zM32 12c-1-3 0-6 2-7" />
    </>
  ),
  mentorship: (
    <>
      <path d="M5 10c0-3 2-5 6-5h12c4 0 6 2 6 5v6c0 3-2 5-6 5h-8l-6 5 1-5c-3 0-5-2-5-5z" />
      <path d="M24 25c1 3 3 4 6 4h4l5 4-1-4c2 0 4-2 4-5v-5c0-3-2-4-5-5" />
      <path d="M11 13h11M11 17h7" />
    </>
  ),
  development: (
    <>
      <path d="M4 8c0-2 1-3 3-3h30c2 0 3 1 3 3v24c0 2-1 3-3 3H7c-2 0-3-1-3-3z" />
      <path d="M4 12h36" />
      <circle cx="8.5" cy="8.6" r="0.9" />
      <circle cx="12.5" cy="8.6" r="0.9" />
      <path d="M17 19l-5 4.5 5 4.5M27 19l5 4.5-5 4.5M24 17.5l-4 12" />
    </>
  ),
  'ai-ml': (
    <>
      <path d="M22 5l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
      <path d="M36 27l1.4 4 4 1.4-4 1.4L36 38l-1.4-4-4-1.4 4-1.4zM9 30l1 2.6 2.6 1-2.6 1L9 37l-1-2.4-2.6-1 2.6-1z" />
    </>
  ),
  marketing: (
    <>
      <path d="M6 17v8c0 1 1 2 2 2h4l14 8V7L12 15H8c-1 0-2 1-2 2z" />
      <path d="M13 27l3 9h4l-2-8" />
      <path d="M31 15c2 2 2 9 0 11M35 11c4 4 4 16 0 20" />
    </>
  ),
  legal: (
    <>
      <path d="M10 6h20c2 0 3 1 3 3v19" />
      <path d="M10 6c-2 0-4 1-4 4s2 3 4 3V34c0 2 1 3 3 3h18" />
      <path d="M15 14h12M15 19h12M15 24h7" />
      <circle cx="31" cy="31" r="5" />
      <path d="M28.5 35.5L27 41l4-2 4 2-1.5-5.5" />
    </>
  ),
};

const Pin = ({ color }: { color: NoteStyle['pin'] }) => (
  <span className={`snb-pin snb-pin--${color}`} aria-hidden="true">
    <span className="snb-pin__shadow" />
    <span className="snb-pin__head" />
  </span>
);

export const ServicesNoticeBoard: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mm = gsap.matchMedia(section);

    mm.add(
      { desktop: DESKTOP_QUERY, motion: MOTION_QUERY },
      (ctx) => {
        const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
        // Reduced motion: leave the finished board exactly as the CSS renders it.
        if (!motion) return;

        const notes = gsap.utils.toArray<HTMLElement>('.snb-note');
        const doodles = gsap.utils.toArray<SVGPathElement>('.snb-draw');

        if (desktop) {
          /* ---------- Stage 1: board settles into place as the section arrives ---------- */
          gsap
            .timeline({
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'top top',
                scrub: 0.6,
              },
            })
            .fromTo(
              '.snb-board',
              { scale: 0.86, yPercent: 10, rotation: -1.5 },
              { scale: 1, yPercent: 0, rotation: 0, ease: 'power2.out' }
            )
            .fromTo(
              '.snb-head > *',
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, stagger: 0.12, ease: 'power2.out' },
              0.1
            )
            .fromTo('.snb-underline', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none' }, 0.5);

          /* ---------- Stage 2 + 3: pinned, note-by-note build, then a hold ---------- */
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
              pin: stage,
              scrub: 0.7,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          gsap.set(doodles, { strokeDashoffset: 1 });

          notes.forEach((note, i) => {
            const style = NOTE_STYLES[i % NOTE_STYLES.length];
            const pin = note.querySelector('.snb-pin');
            const lift = note.querySelector('.snb-note__lift');
            const at = i * 0.85;
            const settleTilt = style.from.r > 0 ? 1.2 : -1.2;

            // Flight: paper drifts in, lifted off the board (bigger + soft distant shadow)
            tl.fromTo(
              note,
              {
                x: () => style.from.x * window.innerWidth,
                y: () => style.from.y * window.innerHeight,
                rotation: style.from.r,
                scale: 1.07,
                opacity: 0,
              },
              { x: 0, y: 0, rotation: settleTilt, scale: 1.015, opacity: 1, duration: 0.6, ease: 'power2.out' },
              at
            )
              .fromTo(lift, { opacity: 0.9, x: 22, y: 30 }, { opacity: 0.55, x: 12, y: 16, duration: 0.6, ease: 'power2.out' }, at)
              // Touch-down: paper meets the cork, shadow tucks in
              .to(note, { scale: 0.99, duration: 0.12, ease: 'power2.in' }, at + 0.6)
              .to(lift, { opacity: 0, x: 0, y: 2, duration: 0.12, ease: 'power2.in' }, at + 0.6)
              // Pin presses in from above
              .fromTo(
                pin,
                { opacity: 0, y: -34, scale: 1.6 },
                { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: 'power3.in' },
                at + 0.62
              )
              // Small settle bounce once the pin bites
              .to(note, { scale: 1, rotation: 0, duration: 0.22, ease: 'back.out(2.6)' }, at + 0.78);

            if (i === 0 && doodles[0]) {
              tl.to(doodles[0], { strokeDashoffset: 0, duration: 0.35 }, at + 0.85);
              tl.fromTo('.snb-note-start', { opacity: 0 }, { opacity: 1, duration: 0.2 }, at + 0.95);
            }
          });

          const allPinned = (notes.length - 1) * 0.85 + 1;
          // Stage 3: finishing doodles, then hold the complete board before release
          tl.to(doodles.slice(1), { strokeDashoffset: 0, duration: 0.4, stagger: 0.12 }, allPinned);
          tl.to({}, { duration: 1.1 });
        } else {
          /* ---------- Narrow / short screens: no pin, each note lands as it scrolls in ---------- */
          gsap.fromTo('.snb-head > *', { opacity: 0, y: 20 }, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 45%', scrub: 0.5 },
          });

          notes.forEach((note, i) => {
            const pin = note.querySelector('.snb-pin');
            const side = i % 2 === 0 ? -1 : 1;
            gsap
              .timeline({
                scrollTrigger: { trigger: note, start: 'top 92%', end: 'top 58%', scrub: 0.5 },
              })
              .fromTo(
                note,
                { opacity: 0, x: side * 36, y: 48, rotation: side * 7, scale: 1.04 },
                { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.7, ease: 'power2.out' }
              )
              .fromTo(pin, { opacity: 0, y: -22, scale: 1.4 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power3.in' }, 0.62)
              .to(note, { y: 2, duration: 0.06, ease: 'power1.out' }, 0.82)
              .to(note, { y: 0, duration: 0.14, ease: 'back.out(2)' }, 0.88);
          });
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="snb"
      id="services"
      aria-labelledby="snb-title"
    >
      <div ref={stageRef} className="snb-stage">
        <header className="snb-head">
          <SectionIndex>SERVICES</SectionIndex>
          <h2 id="snb-title" className="snb-title">
            Things we can help you{' '}
            <span className="snb-title__hand">
              figure out.
              <svg className="snb-title__underline" viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path
                  className="snb-underline"
                  pathLength={1}
                  d="M3 12c38-6 80-9 124-7 30 1 58 4 89 2M60 15c34-3 70-4 104-2"
                />
              </svg>
            </span>
          </h2>
        </header>

        <div className="snb-board">
          <div className="snb-board__cork">
            {/* Decorative scraps & doodles on the cork */}
            <div className="snb-deco" aria-hidden="true">
              <span className="snb-deco__ring" />
              <span className="snb-deco__scrap snb-deco__scrap--a" />
              <span className="snb-deco__scrap snb-deco__scrap--b" />
              <svg className="snb-deco__arrow" viewBox="0 0 120 90">
                <path
                  className="snb-draw"
                  pathLength={1}
                  d="M112 10C86 6 58 18 44 40 36 52 32 62 30 76M18 64l12 14 12-12"
                />
              </svg>
              <span className="snb-note-start">start here</span>
              <svg className="snb-deco__star" viewBox="0 0 60 60">
                <path
                  className="snb-draw"
                  pathLength={1}
                  d="M30 6l6 17 18 1-14 11 5 18-15-10-15 10 5-18L6 24l18-1z"
                />
              </svg>
              <svg className="snb-deco__squiggle" viewBox="0 0 140 40">
                <path
                  className="snb-draw"
                  pathLength={1}
                  d="M4 26c10-16 20-16 24 0s14 16 24 0 20-16 24 0 14 16 24 0 18-14 32-6"
                />
              </svg>
            </div>

            <ul className="snb-notes" role="list">
              {SERVICES.map((service, i) => {
                const style = NOTE_STYLES[i % NOTE_STYLES.length];
                return (
                  <li
                    key={service.id}
                    className="snb-cell"
                    style={
                      {
                        '--paper': style.paper,
                        '--tilt': `${style.tilt}deg`,
                        '--dx': style.dx,
                        '--dy': style.dy,
                        '--note-w': style.width,
                        '--pin-x': style.pinX,
                      } as React.CSSProperties
                    }
                  >
                    <article className="snb-note">
                      <span className="snb-note__lift" aria-hidden="true" />
                      <div className="snb-note__paper">
                        <svg className="snb-note__icon" viewBox="0 0 44 44" aria-hidden="true">
                          {ICONS[service.id]}
                        </svg>
                        <h3 className="snb-note__title">{service.name}</h3>
                        <p className="snb-note__body">{service.summary}</p>
                      </div>
                      <Pin color={style.pin} />
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesNoticeBoard;
