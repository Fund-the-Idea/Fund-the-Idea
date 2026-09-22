'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/data/config';

export const Footer: React.FC = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-layout">
          <div>
            <Link href="/" className="brand-logo">
              <Image
                src="/icon.png"
                alt="Fund The Idea Logo"
                width={36}
                height={36}
                className="brand-logo-img"
              />
              <span>Fund The Idea</span>
            </Link>
            <p className="footer-desc">
              A platform connecting idea creators with funding, software development teams, mentors, and go-to-market execution.
            </p>
            <div style={{ marginTop: '14px', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Configured Admin Desk: {SITE_CONFIG.displayPhone}
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-menu">
              <li>
                <Link href="/about" className="footer-menu-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-menu-link">
                  What We Provide
                </Link>
              </li>
              <li>
                <Link href="/process" className="footer-menu-link">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/partners" className="footer-menu-link">
                  Our Partners
                </Link>
              </li>
              <li>
                <Link href="/projects" className="footer-menu-link">
                  Our Projects
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Capabilities</h4>
            <ul className="footer-menu">
              <li>
                <Link href="/services" className="footer-menu-link">
                  Funding & Investment
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-menu-link">
                  Software & App Development
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-menu-link">
                  AI & Machine Learning
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-menu-link">
                  Mentorship Network
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-menu-link">
                  Growth & GTM Strategy
                </Link>
              </li>
              <li>
                <Link href="/services" className="footer-menu-link">
                  Legal & IP Structuring
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact & Support</h4>
            <ul className="footer-menu">
              <li>
                <Link href="/contact?type=idea" className="footer-menu-link">
                  Submit an Idea
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-menu-link"
                >
                  WhatsApp Admin
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.email} className="footer-menu-link">
                  {SITE_CONFIG.adminEmail}
                </a>
              </li>
              <li>
                <Link href="/contact?type=partner" className="footer-menu-link">
                  Partner Inquiries
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div>
            &copy; {new Date().getFullYear()} Fund The Idea. All submitted concepts are protected under strict
            confidentiality.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link href="/privacy-policy" className="footer-menu-link">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="footer-menu-link">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
