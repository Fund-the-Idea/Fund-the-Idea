import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { SERVICES } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';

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
        indexTag="02 / SERVICES"
        title="What we coordinate"
        description="Six foundational capabilities we bring together to transform early-stage concepts into scalable, fully funded businesses."
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="services-directory">
            {SERVICES.map((service, index) => (
              <div key={service.id} className="service-row">
                <div>
                  <SectionIndex>{`0${index + 1} / CAPABILITY`}</SectionIndex>
                  <div className="service-name">{service.name}</div>
                </div>
                <div className="service-summary">
                  {service.summary}
                </div>
                <div className="service-deliverables-text">
                  <strong>Key Scope & Deliverables</strong>
                  {service.deliverables}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLA & Standards Section */}
      <section
        style={{
          padding: '80px 0',
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header-block">
            <SectionIndex>QUALITY BENCHMARKS</SectionIndex>
            <h2 className="section-heading">Our execution standards</h2>
            <p className="section-subheading">
              Every coordinated capability operates under verifiable institutional requirements.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px',
            }}
          >
            <div style={{ borderTop: '1px solid var(--border-strong)', paddingTop: '16px' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '6px' }}>
                14-Day Diligence Sprints
              </h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Fast-track evaluation protocols ensure partner funds provide clear feedback within two weeks of
                batch review.
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-strong)', paddingTop: '16px' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '6px' }}>
                Production-Grade Code
              </h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                All software engineering studios deliver clean, documented, fully audited repositories with CI/CD
                pipelines and complete IP assignment.
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-strong)', paddingTop: '16px' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '6px' }}>
                Standardized SAFE Docs
              </h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                VentureCraft Legal ensures industry-standard Y-Combinator post-money SAFE documents, preventing
                dilution pitfalls.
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
