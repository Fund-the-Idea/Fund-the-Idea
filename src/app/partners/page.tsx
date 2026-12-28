import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getPartners } from '@/lib/data';
import { PageHeader } from '@/components/layout/PageHeader';
import { FeaturedPartnersSection } from '@/components/views/FeaturedPartnersSection';
import { PreFooterCTA } from '@/components/cta/PreFooterCTA';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Partners — Fund The Idea',
  description:
    'The vetted institutional funds, artificial intelligence labs, product engineering studios, and legal networks collaborating with Fund The Idea.',
};

export default async function PartnersPage() {
  const partners = await getPartners();

  return (
    <>
      <PageHeader
        title="Our partner ecosystem"
        description="The vetted institutional funds, artificial intelligence labs, product engineering studios, and legal networks collaborating with Fund The Idea."
        actions={
          <Link href="/contact?type=partner" className="btn btn-secondary btn-sm">
            Partner With Us &rarr;
          </Link>
        }
      />

      <FeaturedPartnersSection partners={partners} showHeader={false} />

      <PreFooterCTA
        title="Represent a fund, studio, or advisory practice?"
        description="We are continuously vetting specialized engineering studios and seed syndicates to join our venture allocation network."
        primaryBtnText="Contact Us"
        primaryBtnHref="/contact"
        secondaryBtnText="Submit an Idea"
        secondaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
