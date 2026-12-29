'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Project } from '@/types';
import { Button } from '@/components/ui/Button';
import { resolveDriveImageUrl } from '@/lib/drive';

function getSafeExternalUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (category: string) => void;
}

const PROJECT_CATEGORY_ASSETS: Record<string, { image: string; metric: { value: string; label: string } }> = {
  'AI & SaaS': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'HealthTech': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'ClimateTech': { image: '/new images/verdantgrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'FinTech': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
};

const PROJECT_FALLBACK_IMAGES: Record<string, { image: string; metric?: { value: string; label: string } }> = {
  'omniflow-ai': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'neuropulse-ai': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'neuropulse': { image: '/new images/neuropulse.jpg', metric: { value: '+$1.2M', label: 'Seed Round Closed' } },
  'pulsesync-health': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'auraflow-health': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'auraflow': { image: '/new images/auraflow.jpg', metric: { value: '32,000+', label: 'Patients Monitored' } },
  'verdegrid-analytics': { image: '/new images/verdantgrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'verdantgrid': { image: '/new images/verdantgrid.jpg', metric: { value: '14 MW', label: 'Battery Capacity' } },
  'kitepay-settlement': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
  'paybridge-global': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
  'paybridge': { image: '/new images/paybridge.jpg', metric: { value: '$38M+', label: 'Monthly Liquidity' } },
};

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
  onSelectCategory,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [imgSrc, setImgSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!project) return;
    const nId = (project.id || '').toLowerCase();
    const nName = (project.name || '').toLowerCase();
    const catAsset = PROJECT_CATEGORY_ASSETS[project.category] || PROJECT_CATEGORY_ASSETS['AI & SaaS'];
    const fb =
      PROJECT_FALLBACK_IMAGES[project.id] ||
      PROJECT_FALLBACK_IMAGES[nId] ||
      Object.entries(PROJECT_FALLBACK_IMAGES).find(
        ([k]) => nName.includes(k.split('-')[0]) || nId.includes(k.split('-')[0])
      )?.[1] ||
      catAsset;
    const driveUrl = resolveDriveImageUrl(project.driveLink);
    setImgSrc(driveUrl || fb?.image || catAsset?.image || project.imageUrl);
  }, [project]);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open');
      closeBtnRef.current?.focus();

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.classList.remove('modal-open');
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const normalizedId = (project.id || '').toLowerCase();
  const normalizedName = (project.name || '').toLowerCase();
  const categoryAsset = PROJECT_CATEGORY_ASSETS[project.category] || PROJECT_CATEGORY_ASSETS['AI & SaaS'];

  const fallback =
    PROJECT_FALLBACK_IMAGES[project.id] ||
    PROJECT_FALLBACK_IMAGES[normalizedId] ||
    Object.entries(PROJECT_FALLBACK_IMAGES).find(
      ([k]) => normalizedName.includes(k.split('-')[0]) || normalizedId.includes(k.split('-')[0])
    )?.[1] ||
    categoryAsset;

  const driveImageUrl = resolveDriveImageUrl(project.driveLink);
  const physicalFallbackUrl = fallback?.image || categoryAsset?.image || project.imageUrl;
  const resolvedImageUrl = imgSrc || driveImageUrl || physicalFallbackUrl;
  const resolvedMetric = project.highlightMetric || fallback?.metric || categoryAsset?.metric;

  const handleSubmitIdeaClick = () => {
    onClose();
    onSelectCategory('Idea Support');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projectModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog" style={{ maxWidth: '780px' }}>
        <button
          ref={closeBtnRef}
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="modal-inner">
          {/* Visual Hero Banner */}
          {resolvedImageUrl && (
            <div className="project-modal-hero-container">
              <img
                src={resolvedImageUrl}
                alt={`${project.name} preview`}
                className="project-modal-hero-img"
                onError={() => {
                  if (physicalFallbackUrl && resolvedImageUrl !== physicalFallbackUrl) {
                    setImgSrc(physicalFallbackUrl);
                  }
                }}
              />
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <span className="modal-meta-label" style={{ margin: 0 }}>
              {project.category} &middot; {project.status}
            </span>
            {resolvedMetric && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '3px 8px',
                  background: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--brand-primary)',
                }}
              >
                {resolvedMetric.value} {resolvedMetric.label}
              </span>
            )}
          </div>

          <h2 id="projectModalTitle" className="modal-title" style={{ fontSize: '1.65rem' }}>
            {project.name}
          </h2>

          <p className="modal-lead-desc">{project.summary}</p>

          <div className="modal-split-data">
            <div className="modal-data-col">
              <h4>Problem Identified</h4>
              <p>{project.problem}</p>
            </div>
            <div className="modal-data-col">
              <h4>Delivered Solution</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <h4
              style={{
                fontSize: '0.8125rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: 'var(--text-muted)',
                marginBottom: '6px',
              }}
            >
              Delivered Scope & Architecture
            </h4>
            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                marginBottom: '12px',
              }}
            >
              {project.workDelivered}
            </p>
            <div className="project-tech-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="project-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '16px',
              background: 'var(--bg-canvas)',
              borderLeft: '3px solid var(--brand-primary)',
              borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
              marginBottom: '24px',
            }}
          >
            <p
              style={{
                fontSize: '0.9rem',
                fontStyle: 'italic',
                color: 'var(--text-secondary)',
                marginBottom: '6px',
                lineHeight: 1.5,
              }}
            >
              &ldquo;{project.feedback}&rdquo;
            </p>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
              }}
            >
              &mdash; {project.feedbackAuthor}
            </span>
          </div>

          <div className="modal-actions-bar">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            {getSafeExternalUrl(project.liveUrl) && (
              <a
                href={getSafeExternalUrl(project.liveUrl)!}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Deployment Link &rarr;
              </a>
            )}
            <Button variant="primary" size="sm" onClick={handleSubmitIdeaClick}>
              Submit Similar Concept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
