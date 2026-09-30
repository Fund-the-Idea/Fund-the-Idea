'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const ScrollObserver: React.FC = () => {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('has-scroll-reveal');

    // 1. Top reading progress bar
    const progressBar = document.getElementById('scrollProgressBar');
    const updateProgress = () => {
      if (!progressBar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      progressBar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // 2. Smooth scrolling for internal anchor links without needing CSS smooth scroll on <html>
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // 2. IntersectionObserver for elements entering from below the fold
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05,
      }
    );

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const primeOrReveal = (el: HTMLElement, staggerIndex: number = 0) => {
      if (el.closest('[data-local-reveal]')) return;
      if (el.classList.contains('is-revealed')) return;

      const rect = el.getBoundingClientRect();
      const isAlreadyOnScreen = rect.top < window.innerHeight && rect.bottom > 0;

      el.classList.add('scroll-reveal-item');
      el.setAttribute('data-stagger', (staggerIndex % 6).toString());

      if (prefersReducedMotion) {
        el.classList.add('is-revealed');
        return;
      }

      if (isAlreadyOnScreen) {
        // Sequenced spring entrance so user visibly sees elements come alive on page load
        setTimeout(() => {
          el.classList.add('is-revealed');
        }, 60 + (staggerIndex % 6) * 80);
      } else {
        // Below the fold — observe and animate IN when user scrolls to it
        observer.observe(el);
      }
    };

    const scanAndObserve = () => {
      // 1. Standalone section headers and intro narrative blocks
      const headers = document.querySelectorAll<HTMLElement>(
        '.section-header-block, .about-intro-text, .prefooter-inner, [data-scroll]'
      );
      headers.forEach((el) => {
        primeOrReveal(el, 0);
      });

      // 2. Staggered card containers
      const staggerContainers = document.querySelectorAll(
        '.hurdles-list, .services-directory, .process-flow-cols, .partners-directory-grid, .projects-editorial-grid, .footer-layout, .process-action-box, .about-hurdles-matrix, .about-pillars-grid, .about-metrics-strip, .about-personas-grid'
      );
      staggerContainers.forEach((container) => {
        const items = Array.from(container.children) as HTMLElement[];
        items.forEach((item, index) => {
          primeOrReveal(item, index);
        });
      });

      // 3. Standalone cards fallback
      const cards = document.querySelectorAll<HTMLElement>(
        '.service-row, .process-col, .partner-entry, .project-case-item, .project-stage-row, .hurdle-row, .about-hurdle-card, .about-pillar-card, .about-metric-card, .about-persona-card'
      );
      cards.forEach((card, index) => {
        primeOrReveal(card, index);
      });
    };

    scanAndObserve();

    // Secondary scans to catch client-island hydration (Partners, Projects)
    const timer1 = setTimeout(scanAndObserve, 250);
    const timer2 = setTimeout(scanAndObserve, 750);

    const mutationObserver = new MutationObserver(() => {
      scanAndObserve();
    });

    if (document.body) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    // Global replay function
    (window as unknown as { replayAnimations: () => void }).replayAnimations = () => {
      const items = document.querySelectorAll<HTMLElement>('.scroll-reveal-item');
      items.forEach((item) => {
        item.classList.remove('is-revealed');
      });
      setTimeout(() => {
        scanAndObserve();
      }, 50);
    };

    // 3. Global Card Hover Animation Latency Engine (2.5s persistence)
    // Ensures card animations, 3D border beams, and elevation linger for 2.5s after cursor leaves
    const activeCardTimers = new Map<HTMLElement, NodeJS.Timeout>();
    const CARD_SELECTOR =
      '.card-3d-interactive, .benchmark-card-3d, .about-pillar-card, .about-metric-card, .about-persona-card, .about-hurdle-card, .process-resp-card, .process-col, .service-row, .metric-col, .partner-entry, .project-media-card, .capability-image-frame, .process-media-card';

    const handleGlobalMouseOver = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(CARD_SELECTOR);
      if (!card) return;

      const existingTimer = activeCardTimers.get(card);
      if (existingTimer) {
        clearTimeout(existingTimer);
        activeCardTimers.delete(card);
      }
      card.classList.add('is-animating');
    };

    const handleGlobalMouseOut = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>(CARD_SELECTOR);
      if (!card) return;

      const related = e.relatedTarget as Node | null;
      if (related && card.contains(related)) {
        return; // Pointer moved to a child element inside the same card
      }

      const existingTimer = activeCardTimers.get(card);
      if (existingTimer) {
        clearTimeout(existingTimer);
      }

      // Latency of 2.5 seconds (2500ms) before turning animation off
      const timer = setTimeout(() => {
        card.classList.remove('is-animating');
        activeCardTimers.delete(card);
      }, 2500);

      activeCardTimers.set(card, timer);
    };

    document.addEventListener('mouseover', handleGlobalMouseOver, { passive: true });
    document.addEventListener('mouseout', handleGlobalMouseOut, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      document.removeEventListener('click', handleAnchorClick);
      document.removeEventListener('mouseover', handleGlobalMouseOver);
      document.removeEventListener('mouseout', handleGlobalMouseOut);
      activeCardTimers.forEach((timer) => clearTimeout(timer));
      activeCardTimers.clear();
      clearTimeout(timer1);
      clearTimeout(timer2);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return <div id="scrollProgressBar" className="scroll-progress-bar" aria-hidden="true" />;
};
