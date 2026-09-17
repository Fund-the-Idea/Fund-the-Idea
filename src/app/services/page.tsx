import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { CapabilitiesEditorialSection } from '@/components/sections/CapabilitiesEditorialSection';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'What We Provide — Fund The Idea',
  description:
    'Explore the six foundational capabilities coordinated by Fund The Idea: Funding, Technical Studios, AI/ML Engineering, Mentorship, Growth, and Legal Structuring.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        indexTag="SERVICES"
        title="What we coordinate"
        description="Six foundational capabilities we bring together to transform early-stage concepts into scalable, fully funded businesses."
      />

      <CapabilitiesEditorialSection />

      {/* SLA & Standards Section */}
      <section
        style={{
          padding: '96px 0',
          background: 'var(--bg-canvas)',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-block" style={{ marginBottom: '48px' }}>
            <SectionIndex>QUALITY BENCHMARKS</SectionIndex>
            <h2 className="section-heading">Our execution standards</h2>
            <p className="section-subheading">
              Every coordinated capability operates under verifiable institutional requirements.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '28px',
            }}
          >
            {/* Benchmark 1 */}
            <div className="benchmark-card-3d card-3d-interactive">
              <div className="card-3d-border-beam" aria-hidden="true" />
              <div className="benchmark-icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <span className="benchmark-metric-tag">
                <span className="pulse-dot-emerald" />
                <span>2-WEEK TURNAROUND</span>
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '10px' }}>
                14-Day Diligence Sprints
              </h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                Fast-track evaluation protocols ensure partner funds provide clear feedback within two weeks of
                batch review. No endless founder limbo.
              </p>
            </div>

            {/* Benchmark 2 */}
            <div className="benchmark-card-3d card-3d-interactive">
              <div className="card-3d-border-beam" aria-hidden="true" />
              <div className="benchmark-icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <span className="benchmark-metric-tag">
                <span className="pulse-dot-emerald" />
                <span>AUDITED REPOSITORIES</span>
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '10px' }}>
                Production-Grade Code
              </h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                All software engineering studios deliver clean, documented, fully audited repositories with CI/CD
                pipelines and complete intellectual property assignment.
              </p>
            </div>

            {/* Benchmark 3 */}
            <div className="benchmark-card-3d card-3d-interactive">
              <div className="card-3d-border-beam" aria-hidden="true" />
              <div className="benchmark-icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span className="benchmark-metric-tag">
                <span className="pulse-dot-emerald" />
                <span>YC POST-MONEY STANDARD</span>
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '10px' }}>
                Standardized SAFE Docs
              </h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                VentureCraft Legal ensures industry-standard Y-Combinator post-money SAFE documents, preventing
                unfavorable liquidation preferences or dilution pitfalls.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PreFooterCTA
        title="Need technical execution or capital?"
        description="Tell us about your requirement. We route your briefing directly to the aligned capability leads."
        primaryBtnText="Get Started"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
