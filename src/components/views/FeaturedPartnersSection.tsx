'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Partner } from '@/types';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { PartnerModal } from '@/components/modals/PartnerModal';
import './FeaturedPartnersSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Must mirror reduced-motion media query in FeaturedPartnersSection.css */
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

type DossierTheme = {
  paper: string;
  border: string;
  accent: string;
  tape: string;
  tapeTilt: number;
  restTilt: number;
  startTilt: number;
};

const DOSSIER_THEMES: DossierTheme[] = [
  {
    paper: '#fbf6ea',
    border: '#e7dcc2',
    accent: '#b93f33',
    tape: 'rgba(243, 223, 158, 0.74)',
    tapeTilt: -3.5,
    restTilt: -0.7,
    startTilt: -2.4,
  },
  {
    paper: '#f2f5f7',
    border: '#d6e1ea',
    accent: '#1f496d',
    tape: 'rgba(218, 232, 240, 0.78)',
    tapeTilt: 2.5,
    restTilt: 0.6,
    startTilt: 2.2,
  },
  {
    paper: '#f3f5ed',
    border: '#dbe4d3',
    accent: '#245535',
    tape: 'rgba(222, 234, 211, 0.76)',
    tapeTilt: -2.5,
    restTilt: -0.5,
    startTilt: -1.9,
  },
];

function extractPills(partner: Partner): string[] {
  if (partner.services) {
    const parts = partner.services
      .split(/[,•|]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts.slice(0, 2);
  }
  return ['Rapid MVPs', 'Founder-First'];
}

interface FeaturedPartnersSectionProps {
  partners: Partner[];
  showHeader?: boolean;
}

export const FeaturedPartnersSection: React.FC<FeaturedPartnersSectionProps> = ({
  partners,
  showHeader = true,
}) => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || partners.length === 0) return;

    const mm = gsap.matchMedia(section);

    mm.add({ motion: MOTION_QUERY }, (ctx) => {
      const { motion } = ctx.conditions as { motion: boolean };
      if (!motion) return;

      const slots = gsap.utils.toArray<HTMLElement>('.fps-slot', section);
      const headItems = gsap.utils.toArray<HTMLElement>('.fps-head > *', section);

      if (headItems.length > 0) {
        gsap.fromTo(
          headItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.fps-grid',
          start: 'top 80%',
          once: true,
        },
      });

      slots.forEach((slot, i) => {
        const theme = DOSSIER_THEMES[i % DOSSIER_THEMES.length];
        const stamp = slot.querySelector<HTMLElement>('.fps-stamp');
        const underline = slot.querySelector<SVGPathElement>('.fps-underline-path');
        const at = i * 0.14;

        // 1. Dossier desk-settle: drops from slightly lifted & tilted onto the surface
        tl.fromTo(
          slot,
          {
            opacity: 0,
            y: 32,
            scale: 1.05,
            rotation: theme.startTilt,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: theme.restTilt,
            duration: 0.6,
            ease: 'power2.out',
          },
          at
        );

        // 2. Ink stamp snaps onto the corner right as the card touches down
        if (stamp) {
          tl.fromTo(
            stamp,
            { opacity: 0, scale: 1.55, rotation: -12 },
            {
              opacity: 0.92,
              scale: 1,
              rotation: -4,
              duration: 0.34,
              ease: 'back.out(2.2)',
            },
            at + 0.42
          );
        }

        // 3. Hand-drawn underline sweeps beneath the specialty tag
        if (underline) {
          tl.fromTo(
            underline,
            { strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 0.45,
              ease: 'power2.out',
            },
            at + 0.56
          );
        }
      });
    });

    return () => mm.revert();
  }, [partners.length]);

  return (
    <section
      ref={sectionRef}
      className="fps"
      id="partners"
      aria-labelledby="fps-title"
    >
      <div className="fps-stage">
        {showHeader && (
          <header className="fps-head">
            <div className="fps-head__copy">
              <SectionIndex>PARTNERS</SectionIndex>
              <h2 id="fps-title" className="fps-head__title">
                Our partners
              </h2>
              <p className="fps-head__sub">
                The venture funds, engineering studios, and advisory networks we work with.
              </p>
            </div>
            <Link href="/partners" className="btn btn-secondary btn-sm fps-head__link">
              Browse All Partners &rarr;
            </Link>
          </header>
        )}

        <div className={`fps-grid ${partners.length === 1 ? 'is-single' : ''}`}>
          {partners.map((partner, i) => {
            const theme = DOSSIER_THEMES[i % DOSSIER_THEMES.length];
            const logoSrc = partner.logoUrl || '/images/partners/rivomind.jpg';
            const hasImgError = !!imgErrors[partner.id];
            const pills = extractPills(partner);

            return (
              <div
                key={partner.id}
                className="fps-slot"
                style={
                  {
                    '--fps-tilt': `${theme.restTilt}deg`,
                  } as React.CSSProperties
                }
              >
                <article
                  className="fps-card"
                  style={
                    {
                      '--fps-paper': theme.paper,
                      '--fps-border': theme.border,
                      '--fps-accent': theme.accent,
                      '--fps-tape': theme.tape,
                      '--fps-tape-tilt': `${theme.tapeTilt}deg`,
                    } as React.CSSProperties
                  }
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${partner.name} details`}
                  onClick={() => setSelectedPartner(partner)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPartner(partner);
                    }
                  }}
                >
                  <span className="fps-tape" aria-hidden="true" />

                  <div className="fps-card__top">
                    <div className="fps-logo">
                      {!hasImgError ? (
                        <img
                          src={logoSrc}
                          alt={`${partner.name} logo`}
                          className="fps-logo__img"
                          width={54}
                          height={54}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [partner.id]: true }))
                          }
                        />
                      ) : (
                        <span className="fps-logo__fallback" aria-hidden="true">
                          {partner.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <span className="fps-stamp" aria-label={`Category: ${partner.category}`}>
                      &#10003; {partner.category}
                    </span>
                  </div>

                  <div className="fps-card__body">
                    <h3 className="fps-name">{partner.name}</h3>

                    <div className="fps-tag-wrap">
                      <span className="fps-tag">{partner.tag || 'Strategic Partner'}</span>
                      <svg
                        className="fps-underline-svg"
                        viewBox="0 0 120 7"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          className="fps-underline-path"
                          pathLength={1}
                          d="M2 4.5 Q 60 0.5, 118 4"
                        />
                      </svg>
                    </div>

                    <p className="fps-desc">
                      {partner.shortDesc ||
                        'Supporting founders with specialized capital, engineering, and operational guidance.'}
                    </p>
                  </div>

                  <div className="fps-card__foot">
                    <div className="fps-pills">
                      {pills.map((pill) => (
                        <span key={pill} className="fps-pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                    <span className="fps-cta">
                      View Profile &rarr;
                    </span>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      <PartnerModal
        partner={selectedPartner}
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />
    </section>
  );
};
