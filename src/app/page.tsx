'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Partner, Project } from '@/types';
import { HERO_METRICS, SERVICES, PROCESS_STEPS, PARTNERS, PROJECTS } from '@/data/content';
import { Button } from '@/components/ui/Button';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { PartnerCard } from '@/components/cards/PartnerCard';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { PartnerModal } from '@/components/modals/PartnerModal';
import { ProjectModal } from '@/components/modals/ProjectModal';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';

export default function HomePage() {
  const router = useRouter();
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Take top 3 partners and top 2 projects for the curated homepage preview
  const featuredPartners = PARTNERS.slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 2);

  const handleSelectCategoryForContact = (cat: string) => {
    router.push(`/contact?type=${cat.toLowerCase()}`);
  };

  return (
    <>
      {/* ========================================================================
           HERO SECTION
           ======================================================================== */}
      <section className="hero-section" id="home">
        <div className="container">
          <div className="hero-container">
            <h1 className="hero-title">Connecting ideas with capital, developers, and advisors.</h1>
            <p className="hero-description">
              If you have a strong concept but lack money, a development team, or marketing support, Fund
              The Idea helps connect your idea with the right partners. If you have capital or engineering
              capacity, we bring you vetted opportunities ready to build.
            </p>

            <div className="hero-cta-group">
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

            <div className="hero-metrics-strip">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="metric-col">
                  <span className="metric-val">{metric.value}</span>
                  <span className="metric-lbl">{metric.label}</span>
                </div>
              ))}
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
              <SectionIndex>01 / ABOUT</SectionIndex>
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
              <SectionIndex>02 / SERVICES</SectionIndex>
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
              <SectionIndex>03 / PROCESS</SectionIndex>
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
           PARTNERS TEASER SECTION
           ======================================================================== */}
      <section className="section-partners">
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
              <SectionIndex>04 / PARTNERS</SectionIndex>
              <h2 className="section-heading">Our partners</h2>
              <p className="section-subheading">
                The venture funds, engineering studios, and advisory networks we work with.
              </p>
            </div>
            <Link href="/partners" className="btn btn-secondary btn-sm">
              Browse All Partners &rarr;
            </Link>
          </div>

          <div className="partners-directory-grid">
            {featuredPartners.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                onSelect={(p) => setSelectedPartner(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================
           PROJECTS TEASER SECTION
           ======================================================================== */}
      <section className="section-projects">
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
              <SectionIndex>05 / PROJECTS</SectionIndex>
              <h2 className="section-heading">Completed and ongoing projects</h2>
              <p className="section-subheading">
                A selection of platforms built and funded through the network.
              </p>
            </div>
            <Link href="/projects" className="btn btn-primary btn-sm">
              View All Case Studies &rarr;
            </Link>
          </div>

          <div className="projects-editorial-grid">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================
           PRE-FOOTER CTA BANNER
           ======================================================================== */}
      <PreFooterCTA />

      {/* Modals for featured items */}
      <PartnerModal
        partner={selectedPartner}
        isOpen={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectCategory={handleSelectCategoryForContact}
      />
    </>
  );
}
