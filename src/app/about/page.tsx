import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { ABOUT_HURDLES } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'About Us — Fund The Idea',
  description:
    'Learn why Fund The Idea exists: bridging the gap between promising idea creators, early capital, and dedicated engineering studios.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        indexTag="01 / ABOUT"
        title="Why Fund The Idea exists"
        description="Millions of good ideas never reach launch because execution requires three disciplines at once: early capital, software architecture, and customer distribution. Finding all three independently is where most founders get stuck."
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="about-split-layout">
            <div className="about-intro-text">
              <SectionIndex>THE PROBLEM & THESIS</SectionIndex>
              <h2
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.2,
                  marginBottom: '20px',
                }}
              >
                Turning concepts into enduring companies
              </h2>
              <p>
                Execution is rarely a solo endeavor. Most idea creators have deep vertical expertise—in
                medicine, logistics, clean energy, or commerce—but do not have immediate access to angel
                syndicates, nor do they run full-stack software development studios.
              </p>
              <p>
                On the flip side, venture funds and engineering labs constantly search for high-signal,
                vetted problems worth solving. Fund The Idea acts as the institutional bridge that pairs
                unfunded innovators with the capital and technical firepower to build real software.
              </p>
              <p>
                All concept submissions remain under strict confidentiality. We structure standard SAFE
                notes, Delaware entity setups, and transparent sprint allocations so both founders and
                partners operate with total clarity.
              </p>
            </div>

            <div>
              <SectionIndex>FOUR CRITICAL HURDLES</SectionIndex>
              <div className="hurdles-list" style={{ marginTop: '8px' }}>
                {ABOUT_HURDLES.map((hurdle, idx) => (
                  <div key={idx} className="hurdle-row">
                    <h3>{hurdle.title}</h3>
                    <p>{hurdle.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Sided Ecosystem Overview */}
      <section
        style={{
          padding: '80px 0',
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-header-block">
            <SectionIndex>OPERATING PRINCIPLES</SectionIndex>
            <h2 className="section-heading">How we align incentives</h2>
            <p className="section-subheading">
              Our model removes traditional agency conflict by aligning every participant around milestone
              deliverables.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '40px',
            }}
          >
            <div
              style={{
                borderTop: '2px solid var(--text-primary)',
                paddingTop: '20px',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px' }}>
                For Idea Creators
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                You retain full intellectual property ownership. We pair you with verified capital allocators
                and engineering teams so you never have to navigate technical recruiting or predatory term
                sheets alone.
              </p>
            </div>

            <div
              style={{
                borderTop: '2px solid var(--text-primary)',
                paddingTop: '20px',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px' }}>
                For Investors & Syndicates
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                Receive curated, de-risked ventures where technical feasibility has already been audited by
                certified engineering labs. Capital is deployed against verified development milestones.
              </p>
            </div>

            <div
              style={{
                borderTop: '2px solid var(--text-primary)',
                paddingTop: '20px',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '8px' }}>
                For Development Studios
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                Build high-impact products with committed founder domain experts and guaranteed milestone
                budgeting, without unbillable spec work or ambiguous scope creep.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PreFooterCTA
        title="Have an idea ready to evaluate?"
        description="Submit your concept summary confidentially. Our managing desk provides initial feasibility feedback within 5 business days."
        primaryBtnText="Submit Your Idea"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
