import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getPartners } from '@/lib/data';
import { PageHeader } from '@/components/layout/PageHeader';
import { PartnersFilterView } from '@/components/views/PartnersFilterView';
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
        indexTag="PARTNERS"
        title="Our partner ecosystem"
        description="The vetted institutional funds, artificial intelligence labs, product engineering studios, and legal networks collaborating with Fund The Idea."
        actions={
          <Link href="/contact?type=partner" className="btn btn-secondary btn-sm">
            Partner With Us &rarr;
          </Link>
        }
      />

      <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <PartnersFilterView initialPartners={partners} />
        </div>
      </section>

      <PreFooterCTA
        title="Represent a fund, studio, or advisory practice?"
        description="We are continuously vetting specialized engineering studios and seed syndicates to join our venture allocation network."
        primaryBtnText="Apply as a Partner"
        primaryBtnHref="/contact?type=partner"
        secondaryBtnText="Submit an Idea"
        secondaryBtnHref="/contact?type=idea"
      />
    </>
  );
}
