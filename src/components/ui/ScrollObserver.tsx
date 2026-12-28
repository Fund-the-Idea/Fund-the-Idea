'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const ScrollObserver: React.FC = () => {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add('has-scroll-reveal');

    // 1. Top reading progress bar (GPU-composited scaleX instead of layout-triggering width)
    const progressBar = document.getElementById('scrollProgressBar');
    const updateProgress = () => {
      if (!progressBar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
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

    const HEADER_SELECTOR = '.section-header-block, .about-intro-text, .prefooter-inner, [data-scroll]';
    const STAGGER_CONTAINER_SELECTOR =
      '.hurdles-list, .services-directory, .process-flow-cols, .partners-directory-grid, .projects-editorial-grid, .footer-layout, .process-action-box, .about-hurdles-matrix, .about-pillars-grid, .about-metrics-strip, .about-personas-grid';
    const CARD_REVEAL_SELECTOR =
      '.service-row, .process-col, .partner-entry, .project-case-item, .project-stage-row, .hurdle-row, .about-hurdle-card, .about-pillar-card, .about-metric-card, .about-persona-card';

    const scanRoot = (root: ParentNode) => {
      const pending: Array<{ el: HTMLElement; staggerIndex: number; onScreen: boolean }> = [];
      const seen = new Set<HTMLElement>();
      const vh = window.innerHeight;

      const queueElement = (el: HTMLElement, staggerIndex: number) => {
        if (seen.has(el)) return;
        if (el.classList.contains('is-revealed') || el.classList.contains('scroll-reveal-item')) return;
        if (el.closest('[data-local-reveal]')) return;
        seen.add(el);
        const rect = el.getBoundingClientRect();
        pending.push({
          el,
          staggerIndex,
          onScreen: rect.top < vh && rect.bottom > 0,
        });
      };

      // Batch all DOM reads before any class/attribute writes
      root.querySelectorAll<HTMLElement>(HEADER_SELECTOR).forEach((el) => queueElement(el, 0));

      root.querySelectorAll(STAGGER_CONTAINER_SELECTOR).forEach((container) => {
        Array.from(container.children).forEach((item, index) => {
          if (item instanceof HTMLElement) queueElement(item, index);
        });
      });

      root.querySelectorAll<HTMLElement>(CARD_REVEAL_SELECTOR).forEach((card, index) => {
        queueElement(card, index);
      });

      if (root instanceof HTMLElement) {
        if (root.matches(HEADER_SELECTOR)) queueElement(root, 0);
        else if (root.matches(CARD_REVEAL_SELECTOR)) queueElement(root, 0);
      }

      // Now perform all DOM writes
      for (const { el, staggerIndex, onScreen } of pending) {
        el.classList.add('scroll-reveal-item');
        el.setAttribute('data-stagger', (staggerIndex % 6).toString());

        if (prefersReducedMotion) {
          el.classList.add('is-revealed');
        } else if (onScreen) {
          setTimeout(() => {
            el.classList.add('is-revealed');
          }, 60 + (staggerIndex % 6) * 80);
        } else {
          observer.observe(el);
        }
      }
    };

    scanRoot(document);

    // Scope MutationObserver strictly to newly added DOM subtrees (no full-document re-scans)
    const pendingRoots = new Set<HTMLElement>();
    let mutationRaf: number | null = null;
    const flushPendingRoots = () => {
      mutationRaf = null;
      pendingRoots.forEach((node) => {
        if (node.isConnected) scanRoot(node);
      });
      pendingRoots.clear();
    };

    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            pendingRoots.add(node);
          }
        });
      }
      if (pendingRoots.size > 0 && mutationRaf === null) {
        mutationRaf = requestAnimationFrame(flushPendingRoots);
      }
    });

    if (document.body) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    // Global replay function
    (window as unknown as { replayAnimations: () => void }).replayAnimations = () => {
      const items = document.querySelectorAll<HTMLElement>('.scroll-reveal-item');
      items.forEach((item) => {
        item.classList.remove('is-revealed', 'scroll-reveal-item');
      });
      setTimeout(() => {
        scanRoot(document);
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
      if (mutationRaf !== null) cancelAnimationFrame(mutationRaf);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return <div id="scrollProgressBar" className="scroll-progress-bar" aria-hidden="true" />;
};
