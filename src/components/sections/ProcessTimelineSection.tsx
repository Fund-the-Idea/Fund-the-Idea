'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ProcessMediaCard } from '@/components/cards/ProcessMediaCard';

interface ProcessStage {
  step: number;
  stageNumber: string;
  timing: string;
  title: string;
  summary: string;
  founderAction: string;
  ftiAction: string;
  deliverable: string;
  metric: string;
  image: string;
  imageFallback: string;
  imageAlt: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: 1,
    stageNumber: '01',
    timing: '48-Hour Response SLA',
    title: 'Submission & Confidential Briefing',
    summary:
      'Submit your concept briefing confidentially through our encrypted intake portal or direct WhatsApp partner desk. Your intellectual property remains 100% yours under standard mutual NDA from moment zero.',
    founderAction:
      'Provide core problem definition, target customer persona, initial validation, and key missing resources (capital, engineering studio, or GTM).',
    ftiAction:
      'Log briefing in encrypted queue, execute mutual non-disclosure agreement, and assign to a sector-specific venture review committee.',
    deliverable: 'Signed Mutual NDA & Encrypted Concept Vault',
    metric: '100% Founder IP Defense',
    image: '/images/process/step-1-submission.jpg',
    imageFallback:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Founder in modern tech office conducting a confidential strategic concept briefing and NDA documentation review',
  },
  {
    step: 2,
    stageNumber: '02',
    timing: '5-Day Feasibility Window',
    title: '5-Day Feasibility Review',
    summary:
      'Our team evaluates market opportunity, technical architecture viability, and capital outlay within five business days to author a clear production blueprint.',
    founderAction:
      'Participate in a focused 30-minute diligence briefing call with our engineering and venture leads to review assumptions.',
    ftiAction:
      'Produce comprehensive feasibility scorecard, identify cloud and technical architecture needs, and scope the MVP sprint roadmap.',
    deliverable: 'Feasibility Scorecard & MVP Architecture Spec',
    metric: '5-Day Turnaround Guarantee',
    image: '/images/process/step-2-feasibility.jpg',
    imageFallback:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Engineering and venture diligence team auditing software architecture diagrams and technical feasibility',
  },
  {
    step: 3,
    stageNumber: '03',
    timing: 'Syndication & SAFE Terms',
    title: 'Ecosystem Matching & Syndication',
    summary:
      'We match the validated concept with aligned angel syndicates, an established software engineering studio, and vertical industry mentors eager to co-build.',
    founderAction:
      'Review syndicate terms, confirm studio engineering lead, and sign standard founder-friendly venture agreements.',
    ftiAction:
      'Facilitate Post-Money SAFE note structuring, set up milestone-based escrow tranche schedules, and incorporate Delaware C-Corp if needed.',
    deliverable: 'Post-Money SAFE & Dedicated Studio Pairing',
    metric: 'Pre-Vetted Studio & Angel Network',
    image: '/images/process/step-3-syndication.jpg',
    imageFallback:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Venture capital syndication meeting with strategic angel partners and studio leads aligning terms in boardroom',
  },
  {
    step: 4,
    stageNumber: '04',
    timing: 'Milestone Escrow Sprints',
    title: 'Milestone-Driven Execution',
    summary:
      'The engineering studio builds the production MVP while investor funds release in transparent, audited tranches strictly against verified sprint deliverables.',
    founderAction:
      'Act as product visionary, conduct weekly user interviews, and participate in sprint acceptance demos alongside the lead engineer.',
    ftiAction:
      'Monitor code commits, verify automated CI/CD test suites, inspect builds, and release milestone escrow funds to developers.',
    deliverable: 'Production MVP Application & Verified Test Suites',
    metric: 'Tranche Release Against Code Commits',
    image: '/images/process/step-4-execution.jpg',
    imageFallback:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Senior software engineers developing production application in dark mode IDE during active engineering sprint',
  },
  {
    step: 5,
    stageNumber: '05',
    timing: 'Market Launch & Seed',
    title: 'Market Launch & Growth Sprints',
    summary:
      'The production application launches to market with tailored go-to-market playbooks, initial user acquisition, retention tracking, and follow-on seed prep.',
    founderAction:
      'Onboard initial paying customers, gather feedback, and review key retention metrics with the growth director.',
    ftiAction:
      'Coordinate ScaleWave growth director, prepare Series Seed pitch deck, author diligence dataroom, and introduce follow-on VCs.',
    deliverable: 'Initial Customer Traction & Series Seed Pitch Deck',
    metric: 'Tier-1 Institutional VC Introductions',
    image: '/images/process/step-5-growth.jpg',
    imageFallback:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Real-time product launch analytics dashboard displaying active user growth, retention metrics, and revenue charts',
  },
];

export const ProcessTimelineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState<string>('01');

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stages = Array.from(sectionEl.querySelectorAll<HTMLElement>('.process-stage-row'));

    if (prefersReducedMotion) {
      stages.forEach((stage) => stage.classList.add('is-revealed'));
      return;
    }

    // STAGE 01: Reveal shortly after page load with smooth spring so user visibly sees it come alive
    const initialTimer = setTimeout(() => {
      if (stages[0]) {
        stages[0].classList.add('is-revealed');
      }
    }, 220);

    // If page loaded while already scrolled down
    const currentScrollY = window.scrollY;
    if (currentScrollY > 100) {
      stages.forEach((stage) => {
        const rect = stage.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
          stage.classList.add('is-revealed');
        }
      });
    }

    // Scroll listener to animate subsequent stages alive as user reaches them
    const handleScroll = () => {
      const triggerY = window.innerHeight * 0.78;
      let currentActive = '01';

      stages.forEach((stage) => {
        const rect = stage.getBoundingClientRect();
        const stageNum = stage.getAttribute('data-stage') || '01';

        // Check active for quick-nav
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.2) {
          currentActive = stageNum;
        }

        // Animate alive when element enters viewport
        if (!stage.classList.contains('is-revealed')) {
          if (rect.top <= triggerY && rect.bottom >= 0) {
            stage.classList.add('is-revealed');
          }
        }
      });

      setActiveStage(currentActive);
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Initial check
    handleScroll();

    return () => {
      clearTimeout(initialTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, stageNum: string) => {
    e.preventDefault();
    const targetEl = document.getElementById(`stage-${stageNum}`);
    if (targetEl) {
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="process-alternating-section">
      <div className="container">
        {/* Quick Stage Navigation Pill Bar */}
        <nav className="process-quick-nav" aria-label="Process Stages Quick Navigation">
          {PROCESS_STAGES.map((stage) => (
            <a
              key={stage.step}
              href={`#stage-${stage.stageNumber}`}
              onClick={(e) => handleNavClick(e, stage.stageNumber)}
              className={`process-nav-pill ${
                activeStage === stage.stageNumber ? 'active' : ''
              }`}
            >
              <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                {stage.stageNumber}
              </span>
              <span>{stage.title.split(' ')[0]}</span>
            </a>
          ))}
        </nav>

        {/* Alternating Journey Stack with Central Spine */}
        <div className="process-stages-stack">
          {/* Desktop Center Timeline Spine */}
          <div className="process-timeline-spine" aria-hidden="true" />

          {PROCESS_STAGES.map((stage, index) => {
            // Desktop alternating layout:
            // Index 0 (Stage 01): Standard -> Content Left, Media Right
            // Index 1 (Stage 02): Reversed -> Media Left, Content Right (Content on right, below Stage 01!)
            // Index 2 (Stage 03): Standard -> Content Left, Media Right (Content on left, below Stage 02!)
            // Index 3 (Stage 04): Reversed -> Media Left, Content Right (Content on right, below Stage 03!)
            // Index 4 (Stage 05): Standard -> Content Left, Media Right (Content on left, below Stage 04!)
            const isReversed = index % 2 === 1;

            return (
              <article
                key={stage.step}
                id={`stage-${stage.stageNumber}`}
                data-stage={stage.stageNumber}
                className={`process-stage-row ${
                  isReversed ? 'stage-reversed' : 'stage-standard'
                }`}
              >
                {/* Central Milestone Spine Node (Desktop Only) */}
                <div className="process-spine-marker" aria-hidden="true">
                  <span>{stage.stageNumber}</span>
                </div>

                {/* Stage Content Column */}
                <div className="process-stage-content">
                  <div className="process-stage-header">
                    <span className="process-timing-badge">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {stage.timing}
                    </span>
                  </div>

                  <h2 className="process-stage-title">{stage.title}</h2>

                  <p className="process-stage-summary">{stage.summary}</p>

                  {/* Split Action Box: Founder vs FTI */}
                  <div className="process-responsibilities-grid">
                    <div className="process-resp-card founder-card">
                      <span className="process-resp-role">Founder Responsibility</span>
                      <span className="process-resp-text">{stage.founderAction}</span>
                    </div>

                    <div className="process-resp-card fti-card">
                      <span className="process-resp-role">FTI Coordination</span>
                      <span className="process-resp-text">{stage.ftiAction}</span>
                    </div>
                  </div>

                  {/* Deliverable Bar */}
                  <div className="process-deliverable-bar">
                    <strong>Deliverable:</strong>
                    <span>{stage.deliverable}</span>
                  </div>
                </div>

                {/* Tailored Media Column */}
                <div className="process-stage-media">
                  <ProcessMediaCard
                    step={stage.step}
                    stageNumber={stage.stageNumber}
                    badge={`STAGE ${stage.stageNumber}`}
                    metric={stage.metric}
                    image={stage.image}
                    imageFallback={stage.imageFallback}
                    imageAlt={stage.imageAlt}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
