import React from 'react';
import Link from 'next/link';
import { getPartners, getProjects } from '@/lib/data';
import { SectionIndex } from '@/components/ui/SectionIndex';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { FeaturedPartnersSection } from '@/components/views/FeaturedPartnersSection';
import { FeaturedProjectsSection } from '@/components/views/FeaturedProjectsSection';
import { ServicesWarpCarousel } from '@/components/sections/ServicesWarpCarousel';
import { ProcessFrameHero } from '@/components/sections/ProcessFrameHero';
import { FundTheIdeaHero } from '@/components/sections/FundTheIdeaHero';

// Cache homepage with ISR; admin mutations call revalidatePath('/') for instant updates
export const revalidate = 60;

export default async function HomePage() {
  const [allPartners, allProjects] = await Promise.all([
    getPartners(),
    getProjects(),
  ]);
  const featuredPartners = allPartners.slice(0, 3);
  const featuredProjects = allProjects.slice(0, 4);

  return (
    <>
      <FundTheIdeaHero />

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
          </div>
        </div>

        <ServicesWarpCarousel />
      </section>

      {/* ========================================================================
           PROCESS TEASER SECTION
           ======================================================================== */}
      <section className="section-process" id="process">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '20px',
              marginBottom: '24px',
            }}
          >
            <div>
              <SectionIndex>PROCESS</SectionIndex>
              <h2 className="section-heading">How it works</h2>
              <p className="section-subheading">
                A five-stage process from initial idea submission to funded company.
              </p>
            </div>
            <Link href="/process" className="text-link">
              Explore Full 5-Stage Timeline &rarr;
            </Link>
          </div>
        </div>

        <ProcessFrameHero />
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
