'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ServiceItem } from '@/types';
import { CapabilityMediaCard } from '@/components/cards/CapabilityMediaCard';

interface CapabilityChapterItemProps {
  service: ServiceItem;
  index: number;
}

export const CapabilityChapterItem: React.FC<CapabilityChapterItemProps> = ({ service, index }) => {
  const chapterRef = useRef<HTMLElement>(null);
  const dockTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Alternating Zigzag layout (same as ProjectCard):
  // Even index (0, 2, 4): Image on Right, Content on Left (layout-image-right)
  // Odd index (1, 3, 5): Image on Left, Content on Right (layout-image-left)
  const isImageRight = index % 2 === 0;
  const layoutClass = isImageRight ? 'layout-image-right' : 'layout-image-left';

  // Animation Stage: 'idle' (below viewport) -> 'centered' (hero pop-up in center) -> 'docked' (glides to its zigzag side, text unfolds)
  const [animationStage, setAnimationStage] = useState<'idle' | 'centered' | 'docked'>('idle');

  useEffect(() => {
    const el = chapterRef.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimationStage('docked');
      return;
    }

    const evaluateStage = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      // When the chapter is below the viewport
      if (rect.top > vh * 0.94) {
        setAnimationStage('idle');
        if (dockTimerRef.current) {
          clearTimeout(dockTimerRef.current);
          dockTimerRef.current = null;
        }
        return;
      }

      // When comfortably scrolled into reading position
      if (rect.top <= vh * 0.52) {
        setAnimationStage('docked');
        if (dockTimerRef.current) {
          clearTimeout(dockTimerRef.current);
          dockTimerRef.current = null;
        }
        return;
      }

      // In the focal entry zone: image pops up in center, then smoothly glides to docked side
      if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
        setAnimationStage((prev) => {
          if (prev === 'docked') return prev;
          if (prev !== 'centered') {
            if (dockTimerRef.current) clearTimeout(dockTimerRef.current);
            dockTimerRef.current = setTimeout(() => {
              setAnimationStage('docked');
              dockTimerRef.current = null;
            }, 550);
            return 'centered';
          }
          return prev;
        });
      }
    };

    evaluateStage();

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          evaluateStage();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (dockTimerRef.current) {
        clearTimeout(dockTimerRef.current);
      }
    };
  }, [index]);

  const chapterNumber = `0${index + 1} / CAPABILITY`;
  const deliverablesItems = service.deliverables
    .split(', ')
    .map((item) => item.trim());

  return (
    <article
      ref={chapterRef}
      id={`capability-${service.id}`}
      className={`capability-chapter capability-stage-row is-revealed ${layoutClass} stage-${animationStage}`}
      data-capability-id={service.id}
      data-index={index}
      data-local-reveal="true"
    >
      <div className="capability-grid">
        {/* Media Column (Image pops up in center -> glides to its side) */}
        <div className="capability-media-col capability-stage-media">
          <CapabilityMediaCard
            id={service.id}
            name={service.name}
            image={service.image || ''}
            imageAlt={service.imageAlt}
            index={index}
          />
        </div>

        {/* Content Column (Text unfolds smoothly on the opposite side) */}
        <div className="capability-content-col capability-stage-content">
          <div className="capability-index-wrap">
            <span className="capability-index-tag">{chapterNumber}</span>
          </div>

          <h2 className="capability-title">{service.name}</h2>

          <p className="capability-description">{service.summary}</p>

          <div className="capability-deliverables-block">
            <span className="capability-deliverables-heading">Key Scope & Deliverables</span>
            <ul className="capability-deliverables-list">
              {deliverablesItems.map((item, idx) => (
                <li key={idx} className="capability-deliverable-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="capability-action-group">
            <Link
              href={`/contact?type=${encodeURIComponent(service.name.toLowerCase())}`}
              className="btn btn-secondary btn-sm"
            >
              Inquire About {service.name} &rarr;
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
