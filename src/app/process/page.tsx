import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { PROCESS_STEPS } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'How It Works — Fund The Idea',
  description:
    'A transparent 5-stage venture coordination process from initial concept briefing to fully deployed, funded software application.',
};

const DETAILED_STEPS = [
  {
    step: 1,
    title: 'Submission & Confidential Briefing',
    subtitle: 'Step 1',
    summary:
      'Submit your concept briefing confidentially through our secure intake portal or direct WhatsApp desk. Your IP remains 100% yours under standard mutual NDA.',
    founderAction: 'Provide core problem definition, customer persona, existing research, and what resources you lack.',
    ftiAction: 'Log briefing in encrypted queue and assign to a sector-specific review committee.',
  },
  {
    step: 2,
    title: '5-Day Feasibility Review',
    subtitle: 'Step 2',
    summary:
      'Our team evaluates market opportunity, technical viability, and required capital outlay within five business days.',
    founderAction: 'Participate in a 30-minute diligence briefing call with our engineering and venture leads.',
    ftiAction: 'Produce feasibility scorecard, identify technical architecture needs, and scope MVP sprint roadmap.',
  },
  {
    step: 3,
    title: 'Ecosystem Matching & Syndication',
    subtitle: 'Step 3',
    summary:
      'We match the concept with aligned angel syndicates, an established software engineering studio, and vertical mentors.',
    founderAction: 'Review syndicate terms, confirm studio engineering lead, and sign standard founder agreements.',
    ftiAction: 'Facilitate SAFE note structuring, set up escrow milestone schedules, and incorporate entity if needed.',
  },
  {
    step: 4,
    title: 'Milestone-Driven Execution',
    subtitle: 'Step 4',
    summary:
      'The engineering studio builds the production MVP while investor funds release in transparent tranches against verified sprints.',
    founderAction: 'Act as product visionary, conduct weekly user interviews, and participate in sprint acceptance demos.',
    ftiAction: 'Monitor code commits, verify automated CI/CD test suites, and release milestone funds to developers.',
  },
  {
    step: 5,
    title: 'Market Launch & Growth Sprints',
    subtitle: 'Step 5',
    summary:
      'The production application launches to market with tailored go-to-market playbooks, initial user acquisition, and follow-on round prep.',
    founderAction: 'Onboard initial paying customers, gather feedback, and review key retention metrics.',
    ftiAction: 'Coordinate ScaleWave growth director, prepare Series Seed pitch deck, and introduce follow-on VCs.',
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        indexTag="03 / PROCESS"
        title="How it works"
        description="A transparent, five-stage lifecycle designed to take concepts from raw notes to institutional ventures with zero wasted motion."
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="process-flow-cols" style={{ marginBottom: '64px' }}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="process-col">
                <span className="process-step-num">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          {/* Deep Phase Breakdown */}
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '64px' }}>
            <div className="section-header-block">
              <SectionIndex>STAGE-BY-STAGE DETAIL</SectionIndex>
              <h2 className="section-heading">Detailed operational walkthrough</h2>
              <p className="section-subheading">
                What to expect during each phase of the Fund The Idea ecosystem.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {DETAILED_STEPS.map((step) => (
                <div
                  key={step.step}
                  style={{
                    padding: '32px 0',
                    borderBottom: '1px solid var(--border-subtle)',
                    display: 'grid',
                    gridTemplateColumns: '240px 1fr',
                    gap: '40px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div>
                    <span className="process-step-num">{step.subtitle}</span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{step.title}</h3>
                  </div>

                  <div>
                    <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6 }}>
                      {step.summary}
                    </p>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '24px',
                        background: 'var(--bg-surface)',
                        padding: '20px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '0.8125rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            color: 'var(--text-muted)',
                            marginBottom: '4px',
                          }}
                        >
                          Founder Responsibility
                        </strong>
                        <span style={{ fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
                          {step.founderAction}
                        </span>
                      </div>

                      <div>
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '0.8125rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            color: 'var(--text-muted)',
                            marginBottom: '4px',
                          }}
                        >
                          Fund The Idea Coordination
                        </strong>
                        <span style={{ fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
                          {step.ftiAction}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PreFooterCTA
        title="Ready to enter Step 1?"
        description="Submit your idea today. Initial review takes 5 business days, completely free and strictly confidential."
        primaryBtnText="Submit Concept Briefing"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
