import React from 'react';
import Link from 'next/link';
import { HERO_METRICS, SERVICES, PROCESS_STEPS } from '@/data/content';
import { getPartners, getProjects } from '@/lib/data';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { TypewriterTitle } from '@/components/ui/TypewriterTitle';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { FeaturedPartnersSection } from '@/components/views/FeaturedPartnersSection';
import { FeaturedProjectsSection } from '@/components/views/FeaturedProjectsSection';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { VentureHeroCanvas } from '@/components/ui/VentureHeroCanvas';

// Render dynamically through database queries on every request
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [allPartners, allProjects] = await Promise.all([
    getPartners(),
    getProjects(),
  ]);
  const featuredPartners = allPartners.slice(0, 3);
  const featuredProjects = allProjects.slice(0, 4);

  return (
    <>
      {/* ========================================================================
           HERO SECTION WITH 3D INTERACTIVE VENTURE CONSTELLATION
           ======================================================================== */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="hero-split-grid">
            <div className="hero-container">
              <TypewriterTitle text="Connecting ideas with capital, developers, and advisors." />
              <p className="hero-description hero-fade-in-up hero-delay-1">
                If you have a strong concept but lack money, a development team, or marketing support, Fund
                The Idea helps connect your idea with the right partners. If you have capital or engineering
                capacity, we bring you vetted opportunities ready to build.
              </p>

              <div className="hero-cta-group hero-fade-in-up hero-delay-2">
                <Link href="/contact?type=idea" className="btn btn-primary">
                  Submit an Idea
                </Link>
                <Link href="/projects" className="text-link">
                  Explore Funded Projects &rarr;
                </Link>
                <Link href="/contact?type=investor" className="btn btn-secondary">
                  Investor Inquiries
                </Link>
              </div>

              <div className="hero-metrics-strip hero-fade-in-up hero-delay-3">
                {HERO_METRICS.map((metric, idx) => (
                  <div key={metric.label} className="metric-col">
                    <span className="metric-val">
                      <AnimatedCounter value={metric.value} delay={idx * 120} duration={1900} />
                    </span>
                    <span className="metric-lbl">{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual-col hero-fade-in-up hero-delay-2">
              <VentureHeroCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
           ABOUT TEASER SECTION
           ======================================================================== */}
      <section className="section-about">
        <div className="container">
          <div className="about-split-layout">
            <div className="about-intro-text">
              <SectionIndex>ABOUT</SectionIndex>
              <h2 className="section-heading">Why Fund The Idea exists</h2>
              <p>
                Millions of good ideas never reach launch because execution requires multiple disciplines at
                once: early capital, software architecture, and customer distribution. Finding all three
                independently is where most founders get stuck.
              </p>
              <p>
                Fund The Idea brings together idea owners, investors, technical teams, mentors, and marketing
                resources under one working framework.
              </p>
              <div style={{ marginTop: '24px' }}>
                <Link href="/about" className="text-link">
                  Read Full About Us & Thesis &rarr;
                </Link>
              </div>
            </div>

            <div className="hurdles-list">
              <div className="hurdle-row">
                <h3>Early capital access</h3>
                <p>Connecting founders directly with angel syndicates and micro-funds that evaluate concepts on merit.</p>
              </div>
              <div className="hurdle-row">
                <h3>Technical development</h3>
                <p>Pairing non-technical domain experts with established software studios that build secure web, mobile, and AI apps.</p>
              </div>
              <div className="hurdle-row">
                <h3>Operational guidance</h3>
                <p>Providing direct advisory from exited founders and industry veterans who have built companies in your vertical.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
           SERVICES TEASER SECTION
           ======================================================================== */}
      <section className="section-services">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '36px',
            }}
          >
            <div>
              <SectionIndex>SERVICES</SectionIndex>
              <h2 className="section-heading">What we coordinate</h2>
              <p className="section-subheading">
                Six foundational capabilities we coordinate to turn concepts into sustainable ventures.
              </p>
            </div>
            <Link href="/services" className="btn btn-secondary btn-sm">
              View All 6 Capabilities &rarr;
            </Link>
          </div>

          <div className="services-directory">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="service-row">
                <div className="service-name">{service.name}</div>
                <div className="service-summary">{service.summary}</div>
                <div className="service-deliverables-text">
                  <strong>Key Scope</strong>
                  {service.deliverables}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================
           PROCESS TEASER SECTION
           ======================================================================== */}
      <section className="section-process">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '36px',
            }}
          >
            <div>
              <SectionIndex>PROCESS</SectionIndex>
              <h2 className="section-heading">How it works</h2>
              <p className="section-subheading">
                A five-stage process from initial idea submission to funded company.
              </p>
            </div>
            <Link href="/process" className="btn btn-secondary btn-sm">
              Explore 5-Stage Lifecycle &rarr;
            </Link>
          </div>

          <div className="process-flow-cols">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="process-col">
                <span className="process-step-num">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================
           FEATURED PARTNERS (Client Island)
           ======================================================================== */}
      <FeaturedPartnersSection partners={featuredPartners} />

      {/* ========================================================================
           FEATURED PROJECTS (Client Island)
           ======================================================================== */}
      <FeaturedProjectsSection projects={featuredProjects} />

      {/* ========================================================================
           PRE-FOOTER CTA BANNER
           ======================================================================== */}
      <PreFooterCTA />
    </>
  );
}
