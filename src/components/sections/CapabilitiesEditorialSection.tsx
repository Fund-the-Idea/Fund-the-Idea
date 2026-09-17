'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { SERVICES } from '@/data/content';
import { CapabilitiesAtmosphere } from '@/components/ui/CapabilitiesAtmosphere';
import { CapabilityMediaCard } from '@/components/cards/CapabilityMediaCard';

export const CapabilitiesEditorialSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chapters = Array.from(sectionEl.querySelectorAll<HTMLElement>('.capability-chapter'));

    if (prefersReducedMotion) {
      chapters.forEach((chapter) => chapter.classList.add('is-revealed'));
      return;
    }

    // CHAPTER 01: Reveal shortly after page load so user sees it come alive from translucent
    const timer01 = setTimeout(() => {
      if (chapters[0]) {
        chapters[0].classList.add('is-revealed');
      }
    }, 280);

    // If page loaded while already scrolled down (e.g. browser history restore),
    // reveal chapters that have already passed above the viewport
    const currentScrollY = window.scrollY;
    if (currentScrollY > 150) {
      chapters.forEach((chapter, idx) => {
        if (idx === 0) return;
        const rect = chapter.getBoundingClientRect();
        // If element is already well into or above the screen, reveal it
        if (rect.top < window.innerHeight * 0.65) {
          chapter.classList.add('is-revealed');
        }
      });
    }

    // CHAPTERS 02 - 06: Strictly trigger on demand as user scrolls
    const checkScroll = () => {
      const triggerY = window.innerHeight * 0.72;
      let allRevealed = true;

      chapters.forEach((chapter, index) => {
        if (chapter.classList.contains('is-revealed')) return;
        allRevealed = false;

        // Skip Chapter 01 here as it is handled by the initial timer
        if (index === 0) return;

        const rect = chapter.getBoundingClientRect();
        // Trigger only when element enters the active viewing window
        if (rect.top <= triggerY && rect.bottom >= 0) {
          chapter.classList.add('is-revealed');
        }
      });

      if (allRevealed) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          checkScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      clearTimeout(timer01);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="capabilities-editorial-section" id="capabilities">
      {/* Background Animated Kinetic Grid & Atmosphere */}
      <CapabilitiesAtmosphere />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
    <section ref={sectionRef} className="capabilities-editorial-section" id="capabilities" data-local-reveal>
      <div className="container">
        <div className="capabilities-chapters-stack">
          {SERVICES.map((service, index) => {
            const chapterNumber = `0${index + 1} / CAPABILITY`;
            // Desktop: Even indices (0, 2, 4 -> 01, 03, 05) are standard (Content Left, Image Right)
            // Odd indices (1, 3, 5 -> 02, 04, 06) are reversed (Image Left, Content Right)
            const isReversed = index % 2 === 1;
            
            // Mobile: 01, 03, 05 enter subtly from right; 02, 04, 06 enter subtly from left
            const mobileEntranceDir = index % 2 === 0 ? 'enter-right' : 'enter-left';

            // Split deliverables by comma for clean editorial line items while preserving exact text
            const deliverablesItems = service.deliverables
              .split(', ')
              .map((item) => item.trim());

            return (
              <article
                key={service.id}
                id={`capability-${service.id}`}
                className={`capability-chapter ${isReversed ? 'chapter-reversed' : 'chapter-standard'}`}
                data-capability-id={service.id}
                data-index={index}
              >
                <div className="capability-grid">
                  {/* Media Column (Always 1st on mobile, alternating on desktop) */}
                  <div className={`capability-media-col ${mobileEntranceDir}`}>
                    <CapabilityMediaCard
                      id={service.id}
                      name={service.name}
                      image={service.image || ''}
                      imageAlt={service.imageAlt}
                      index={index}
                    />
                    <div className="capability-image-frame">
                      {service.image && (
                        <Image
                          src={service.image}
                          alt={service.imageAlt || `${service.name} capability visual`}
                          fill
                          sizes="(max-width: 860px) 92vw, (max-width: 1200px) 46vw, 540px"
                          priority={index === 0}
                          loading={index <= 1 ? 'eager' : 'lazy'}
                          className="capability-image"
                        />
                      )}
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="capability-content-col">
                    <div className="capability-index-wrap">
                      <span className="capability-index-tag">{chapterNumber}</span>
                    </div>

                    <h2 className="capability-title">{service.name}</h2>

                    <p className="capability-description">{service.summary}</p>

                    <div className="capability-deliverables-block">
                      <span className="capability-deliverables-heading">Key Scope & Deliverables</span>
                      <ul className="capability-deliverables-list">
                        {deliverablesItems.map((item, idx) => (
                          <li key={idx} className="capability-deliverable-item">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
