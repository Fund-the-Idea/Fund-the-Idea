import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';
import { ProcessTimelineSection } from '@/components/sections/ProcessTimelineSection';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'How It Works — Fund The Idea',
  description:
    'A transparent 5-stage venture coordination process from initial concept briefing to fully deployed, funded software application.',
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        indexTag="PROCESS"
        title="From concept to scaled venture"
        description="A transparent, five-stage lifecycle designed to take concepts from raw notes to institutional ventures with zero wasted motion."
      />

      {/* Alternating Process Stages with Animate-Alive-on-Scroll */}
      <ProcessTimelineSection />

      <PreFooterCTA
        title="Ready to enter Step 1?"
        description="Submit your idea today. Initial review takes 5 business days, completely free and strictly confidential."
        primaryBtnText="Submit Concept Briefing"
        primaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
