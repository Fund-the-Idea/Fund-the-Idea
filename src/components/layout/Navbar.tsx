'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { label: 'About Us', href: '/about' },
    { label: 'What We Provide', href: '/services' },
    { label: 'How It Works', href: '/process' },
    { label: 'Our Partners', href: '/partners' },
    { label: 'Our Projects', href: '/projects' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand-logo" aria-label="Fund The Idea Home">
          <Image
            src="/logo.jpeg"
            alt="Fund The Idea Logo"
            width={36}
            height={36}
            priority
            className="brand-logo-img"
          />
          <span>Fund The Idea</span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    style={
                      isActive
                        ? {
                            color: 'var(--text-primary)',
                            fontWeight: 600,
                            borderBottom: '2px solid var(--text-primary)',
                            paddingBottom: '4px',
                          }
                        : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link href="/contact?type=idea" className="btn btn-primary btn-sm">
            Submit an Idea
          </Link>
          <button
            className="mobile-menu-toggle"
            id="mobileMenuBtn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} id="mobileDrawer">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="nav-link mobile-link"
            style={pathname === item.href ? { fontWeight: 600, color: 'var(--text-primary)' } : undefined}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/contact?type=idea" className="btn btn-primary" style={{ marginTop: '8px' }}>
          Submit an Idea
        </Link>
      </div>
    </header>
  );
};
