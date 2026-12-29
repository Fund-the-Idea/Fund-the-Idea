'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showHomeSticky, setShowHomeSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const transitioningRef = useRef(false);
  const routeResolveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 15);
      setShowHomeSticky(y > 80);
    };

    handleScroll();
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

  const runCurtainTransition = async (href: string, clientX?: number, clientY?: number) => {
    setMobileMenuOpen(false);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !curtainRef.current) {
      router.push(href);
      return;
    }

    if (transitioningRef.current) return;
    transitioningRef.current = true;

    const curtain = curtainRef.current;
    const x = clientX || window.innerWidth / 2;
    const y = clientY || window.innerHeight / 2;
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

  const transitionFnRef = useRef(runCurtainTransition);
  useEffect(() => {
    transitionFnRef.current = runCurtainTransition;
  });

  useEffect(() => {
    const onExternalNavigate = (event: Event) => {
      const detail = (event as CustomEvent<{ href: string; clientX?: number; clientY?: number }>).detail;
      if (!detail?.href) return;
      void transitionFnRef.current(detail.href, detail.clientX, detail.clientY);
    };
    window.addEventListener('fti:navigate', onExternalNavigate);
    return () => window.removeEventListener('fti:navigate', onExternalNavigate);
  }, []);

  const handleNavClick = async (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const currentUrl = window.location.pathname + window.location.search;
    if (currentUrl === href) {
      setMobileMenuOpen(false);
      return;
    }

    e.preventDefault();
    await runCurtainTransition(href, e.clientX, e.clientY);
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
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Process', href: '/process' },
    { label: 'Partners', href: '/partners' },
    { label: 'Projects', href: '/projects' },
  ];

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const showNavbar = pathname !== '/' || showHomeSticky || mobileMenuOpen;

  return (
    <>
      {showNavbar && (
        <>
          <header
            className={`navbar ${isScrolled ? 'scrolled' : ''} ${pathname === '/' ? 'navbar-home-fixed' : ''}`}
            id="navbar"
          >
        <div className="navbar-inner">
          <Link href="/" className="brand-logo" aria-label="Fund The Idea Home" onMouseEnter={() => router.prefetch('/')} onClick={(e) => handleNavClick(e, '/')}>
            <span className="brand-wordmark">FUND THE IDEA</span>
          </Link>

          <div className="navbar-right">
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
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="nav-actions">
              <Link
                href="/contact?type=idea"
                className="navbar-cta"
                onMouseEnter={() => router.prefetch('/contact?type=idea')}
                onClick={(e) => handleNavClick(e, '/contact?type=idea')}
              >
                Submit an Idea
                <ArrowRight aria-hidden className="navbar-cta-arrow" strokeWidth={2} />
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
            className="navbar-cta"
            style={{ marginTop: '8px', justifyContent: 'center' }}
            onClick={(e) => handleNavClick(e, '/contact?type=idea')}
          >
            Submit an Idea
            <ArrowRight aria-hidden className="navbar-cta-arrow" strokeWidth={2} />
          </Link>
        </div>
      </header>

          {pathname !== '/' && <div className="navbar-spacer" aria-hidden="true" />}

          {mobileMenuOpen && (
            <div
              className="mobile-backdrop"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
          )}
        </>
      )}

      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{
          display: 'none',
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          backgroundColor: 'var(--brand-primary, #d24b3e)',
          pointerEvents: 'all',
        }}
      />
    </>
  );
};
