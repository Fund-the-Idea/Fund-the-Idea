import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { SectionIndex } from '@/components/ui/SectionIndex';
import WhoWeAre from './aboutus/who-we-are';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'About Us — Fund The Idea',
  description:
    'Fund The Idea bridges the gap between promising idea creators, early capital, and dedicated software engineering studios with zero wasted motion.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        indexTag="ABOUT US"
        title="Built to eliminate the execution bottleneck"
        description="Transforming promising concepts into launched software companies by uniting early capital, dedicated engineering studios, and vertical domain visionaries."
      />

      {/* Key Venture Metrics Bar */}
      <section style={{ padding: '72px 0 80px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="about-metrics-strip">
            <div className="about-metric-card">
              <span className="about-metric-num">100%</span>
              <span className="about-metric-title">Founder IP Defense</span>
              <span className="about-metric-desc">
                Your intellectual property remains entirely yours under standard mutual NDA.
              </span>
            </div>

            <div className="about-metric-card">
              <span className="about-metric-num">5 Days</span>
              <span className="about-metric-title">Diligence Turnaround</span>
              <span className="about-metric-desc">
                Fast-track feasibility scorecard and technical architecture scoping.
              </span>
            </div>

            <div className="about-metric-card">
              <span className="about-metric-num">$0</span>
              <span className="about-metric-title">Zero Upfront Fees</span>
              <span className="about-metric-desc">
                No fee or predatory equity dilution taken for review or matchmaking.
              </span>
            </div>

            <div className="about-metric-card">
              <span className="about-metric-num">6-8 Wks</span>
              <span className="about-metric-title">Production MVP</span>
              <span className="about-metric-desc">
                Accelerated development sprints from term alignment to customer onboarding.
              </span>
            </div>
          </div>

          {/* 3. The Three Disciplines (Pillars Grid) */}
          <div className="section-header-block">
            <SectionIndex>THE 3 DISCIPLINES / ARCHITECTURE</SectionIndex>
            <h2 className="section-heading">The three pillars of enduring ventures</h2>
            <p className="section-subheading">
              Why great software companies require all three disciplines aligned from day zero.
            </p>
          </div>

          <div className="about-pillars-grid">
            <div className="about-pillar-card" style={{ '--pillar-accent': '#38BDF8' } as React.CSSProperties}>
              <h3 className="about-pillar-title">Domain Visionaries</h3>
              <p className="about-pillar-desc">
                Industry practitioners who understand acute pain points in healthcare, logistics, climate, or commerce. We pair you with technical firepower so you never need to build alone.
              </p>
            </div>

            <div className="about-pillar-card" style={{ '--pillar-accent': '#A855F7' } as React.CSSProperties}>
              <h3 className="about-pillar-title">Dedicated Tech Studios</h3>
              <p className="about-pillar-desc">
                Pre-vetted engineering labs with battle-tested CI/CD pipelines, automated testing, modern cloud infrastructure, and fractional CTO oversight for every sprint.
              </p>
            </div>

            <div className="about-pillar-card" style={{ '--pillar-accent': '#10B981' } as React.CSSProperties}>
              <h3 className="about-pillar-title">Aligned Capital Syndicates</h3>
              <p className="about-pillar-desc">
                Early-stage angel syndicates and micro-funds deploying milestone-based capital into transparent escrow. Funds release only against verified software deliverables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Visual Editorial Split — The Venture Coordination Model */}
      <section style={{ padding: '88px 0', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
        <div className="container">
          <div className="about-editorial-grid">
            <div className="about-editorial-media">
              <img
                src="/images/about/about-venture-lab.jpg"
                alt="Modern venture innovation squad collaborating on software product blueprint in architectural tech studio"
                className="about-editorial-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="about-editorial-content">
              <SectionIndex>VENTURE COORDINATION THESIS</SectionIndex>
              <h2 className="section-heading" style={{ marginBottom: '24px' }}>
                Solving the coordination failure in early-stage tech
              </h2>
              <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '32px' }}>
                The barrier to launching enduring software companies is rarely a shortage of ideas. It is the friction of coordinating capital, engineering squads, and distribution simultaneously without predatory dilution.
              </p>

              <div className="about-bullet-item">
                <div className="about-bullet-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="about-bullet-title">Standard Founder-Friendly Legal Guardrails</h4>
                  <p className="about-bullet-desc">
                    All agreements utilize standard Post-Money SAFE instruments and mutual NDAs with zero hidden warrants.
                  </p>
                </div>
              </div>

              <div className="about-bullet-item">
                <div className="about-bullet-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="about-bullet-title">Audited Milestone Escrow</h4>
                  <p className="about-bullet-desc">
                    Tranches unlock strictly as code is committed and tests pass, protecting both founder equity and investor capital.
                  </p>
                </div>
              </div>

              <div className="about-bullet-item">
                <div className="about-bullet-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="about-bullet-title">Go-To-Market from Sprint Zero</h4>
                  <p className="about-bullet-desc">
                    Product positioning, customer interviews, and follow-on Series Seed pipelines are integrated into the initial build.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. The 4 Critical Hurdles (Problem vs. Solution Matrix) */}
      <section style={{ padding: '88px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-header-block">
            <SectionIndex>HURDLES SOLVED / EXECUTION MATRIX</SectionIndex>
            <h2 className="section-heading">How we de-risk the 4 fatal startup hurdles</h2>
            <p className="section-subheading">
              Eliminating the primary failure points that kill promising early-stage technology concepts.
            </p>
          </div>

          <div className="about-hurdles-matrix">
            <div className="about-hurdle-card">
              <h3 className="about-hurdle-title">Early Capital Access</h3>
              <div className="about-hurdle-comparison">
                <div className="about-comparison-row">
                  <span className="about-badge-bottleneck">Hurdle</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Gatekept venture networks and predatory angel brokers demanding disproportionate equity.
                  </span>
                </div>
                <div className="about-comparison-row">
                  <span className="about-badge-solution">FTI Model</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    Merit-based syndication connecting ideas with vetted micro-funds within 10 business days.
                  </span>
                </div>
              </div>
            </div>

            <div className="about-hurdle-card">
              <h3 className="about-hurdle-title">Technical Development</h3>
              <div className="about-hurdle-comparison">
                <div className="about-comparison-row">
                  <span className="about-badge-bottleneck">Hurdle</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Hiring costly freelance dev agencies with zero technical accountability or skin in the game.
                  </span>
                </div>
                <div className="about-comparison-row">
                  <span className="about-badge-solution">FTI Model</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    Dedicated engineering studios building modern apps under milestone-verified escrow release.
                  </span>
                </div>
              </div>
            </div>

            <div className="about-hurdle-card">
              <h3 className="about-hurdle-title">Operational Governance</h3>
              <div className="about-hurdle-comparison">
                <div className="about-comparison-row">
                  <span className="about-badge-bottleneck">Hurdle</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Navigating entity incorporation, IP assignment, and capitalization tables with legal confusion.
                  </span>
                </div>
                <div className="about-comparison-row">
                  <span className="about-badge-solution">FTI Model</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    Turnkey Delaware C-Corp setups, mutual NDAs, and standard SAFE documentation.
                  </span>
                </div>
              </div>
            </div>

            <div className="about-hurdle-card">
              <h3 className="about-hurdle-title">Go-To-Market Distribution</h3>
              <div className="about-hurdle-comparison">
                <div className="about-comparison-row">
                  <span className="about-badge-bottleneck">Hurdle</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Building in isolation without early customer validation, resulting in zero launch traction.
                  </span>
                </div>
                <div className="about-comparison-row">
                  <span className="about-badge-solution">FTI Model</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    Early paying customer pilots, GTM playbooks, and introductions to follow-on Series Seed VCs.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Incentive Alignment Personas */}
      <section style={{ padding: '88px 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-header-block">
            <SectionIndex>INCENTIVE ALIGNMENT / ECOSYSTEM</SectionIndex>
            <h2 className="section-heading">How we align incentives with zero conflict</h2>
            <p className="section-subheading">
              Our model removes traditional agency conflict by ensuring every participant wins together.
            </p>
          </div>

          <div className="about-personas-grid">
            <div className="about-persona-card persona-founder">
              <span className="about-persona-role">For Idea Creators</span>
              <h3 className="about-persona-title">Domain Experts</h3>
              <p className="about-persona-body">
                Retain complete intellectual property ownership. We pair you with verified capital allocators and software studios so you never navigate technical hiring or predatory terms alone.
              </p>
              <div className="about-persona-benefit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Mutual NDA & 100% IP Protection</span>
              </div>
            </div>

            <div className="about-persona-card persona-investor">
              <span className="about-persona-role">For Investors</span>
              <h3 className="about-persona-title">Syndicates & Angels</h3>
              <p className="about-persona-body">
                Receive curated, de-risked ventures where technical architecture and market feasibility have been audited by software labs. Capital deploys against verified milestone deliverables.
              </p>
              <div className="about-persona-benefit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Milestone-Verified Escrow</span>
              </div>
            </div>

            <div className="about-persona-card persona-studio">
              <span className="about-persona-role">For Tech Studios</span>
              <h3 className="about-persona-title">Software Studios</h3>
              <p className="about-persona-body">
                Build high-impact products with committed founder domain experts and guaranteed milestone budgeting, eliminating unbillable spec work and ambiguous scope creep.
              </p>
              <div className="about-persona-benefit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2.5">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>Guaranteed Sprint Funding</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <WhoWeAre />

      {/* 7. PreFooter CTA */}
      <PreFooterCTA
        title="Have an idea ready to evaluate?"
        description="Submit your concept summary confidentially. Our managing desk provides initial feasibility feedback within 5 business days."
        primaryBtnText="Submit Concept Briefing"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
