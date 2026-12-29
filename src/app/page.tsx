import React from 'react';
import { getPartners, getProjects } from '@/lib/data';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { FeaturedPartnersSection } from '@/components/views/FeaturedPartnersSection';
import { FeaturedProjectsSection } from '@/components/views/FeaturedProjectsSection';
import { AboutHandwritingSection } from '@/components/sections/AboutHandwritingSection';
import { ServicesNoticeBoard } from '@/components/sections/ServicesNoticeBoard';
import { ProcessPeelSection } from '@/components/sections/ProcessPeelSection';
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
      <AboutHandwritingSection />

      {/* ========================================================================
           SERVICES TEASER SECTION
           ======================================================================== */}
      <ServicesNoticeBoard />

      {/* ========================================================================
           PROCESS TEASER SECTION
           ======================================================================== */}
      <ProcessPeelSection />

      {/* ========================================================================
           FEATURED PARTNERS (Client Island)
           ======================================================================== */}
      <FeaturedPartnersSection partners={featuredPartners} />

      {/* ========================================================================
           FEATURED PROJECTS (Client Island)
           ======================================================================== */}
      

      {/* ========================================================================
           PRE-FOOTER CTA BANNER
           ======================================================================== */}
      <PreFooterCTA />
    </>
  );
}
