'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);
  const routeResolveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route transition and signal pending curtain reveal
  useEffect(() => {
    setMobileMenuOpen(false);
    if (routeResolveRef.current) {
      const resolve = routeResolveRef.current;
      routeResolveRef.current = null;
      requestAnimationFrame(() => resolve());
    }
  }, [pathname]);

  const handleNavClick = async (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const currentUrl = window.location.pathname + window.location.search;
    if (currentUrl === href) {
      setMobileMenuOpen(false);
      return;
    }

    e.preventDefault();
    setMobileMenuOpen(false);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !curtainRef.current) {
      router.push(href);
      return;
    }

    if (transitioningRef.current) return;
    transitioningRef.current = true;

    const curtain = curtainRef.current;
    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || window.innerHeight / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const closed = `circle(0px at ${x}px ${y}px)`;
    const open = `circle(${radius}px at ${x}px ${y}px)`;

    try {
      curtain.style.display = 'block';
      curtain.style.clipPath = closed;

      const targetPath = href.split('?')[0];
      const samePath = targetPath === pathname;

      // Cover the entire viewport first so heavy destination mounts never drop cover frames
      await curtain.animate(
        [{ clipPath: closed }, { clipPath: open }],
        { duration: 240, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'forwards' }
      ).finished;

      const routeChanged = new Promise<void>((resolve) => {
        if (samePath) {
          setTimeout(resolve, 50);
          return;
        }
        routeResolveRef.current = resolve;
        setTimeout(() => {
          if (routeResolveRef.current === resolve) {
            routeResolveRef.current = null;
            resolve();
          }
        }, 600);
      });

      router.push(href);
      await routeChanged;

      await curtain.animate(
        [{ clipPath: open }, { clipPath: closed }],
        { duration: 240, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'forwards' }
      ).finished;
    } finally {
      curtain.style.display = 'none';
      curtain.style.clipPath = closed;
      transitioningRef.current = false;
    }
  };

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: 'About Us', href: '/about' },
    { label: 'What We Provide', href: '/services' },
    { label: 'How It Works', href: '/process' },
    { label: 'Our Partners', href: '/partners' },
    { label: 'Our Projects', href: '/projects' },
    { label: 'Contact Us', href: '/contact' },
  ];

  if (pathname?.startsWith('/admin') || pathname === '/') {
    return null;
  }

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container navbar-inner">
          <Link href="/" className="brand-logo" aria-label="Fund The Idea Home" onMouseEnter={() => router.prefetch('/')} onClick={(e) => handleNavClick(e, '/')}>
            <Image
              src="/icon.png"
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
                      onMouseEnter={() => router.prefetch(item.href)}
                      onClick={(e) => handleNavClick(e, item.href)}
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
            <Link href="/contact?type=idea" className="btn btn-primary btn-sm" onMouseEnter={() => router.prefetch('/contact?type=idea')} onClick={(e) => handleNavClick(e, '/contact?type=idea')}>
              Submit an Idea
            </Link>
            <button
              className="mobile-menu-toggle"
              id="mobileMenuBtn"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} id="mobileDrawer">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-link ${isActive ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact?type=idea"
            className="btn btn-primary"
            style={{ marginTop: '8px' }}
            onClick={(e) => handleNavClick(e, '/contact?type=idea')}
          >
            Submit an Idea
          </Link>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{
          display: 'none',
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          backgroundColor: '#0C1B48',
          pointerEvents: 'all',
        }}
      />
    </>
  );
};
