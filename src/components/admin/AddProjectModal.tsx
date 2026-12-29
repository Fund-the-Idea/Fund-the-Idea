'use client';

import React, { useState, useEffect } from 'react';
import { Project } from '@/types';

interface AddProjectModalProps {
  isOpen: boolean;
  projectToEdit?: Project | null;
  onClose: () => void;
  onSuccess: (project: Project, isEdit: boolean) => void;
}

export const AddProjectModal: React.FC<AddProjectModalProps> = ({
  isOpen,
  projectToEdit,
  onClose,
  onSuccess,
}) => {
  const isEdit = !!projectToEdit;

  const [formData, setFormData] = useState({
    name: '',
    id: '',
    category: 'AI & SaaS',
    status: 'Completed & Scaled',
    summary: '',
    problem: '',
    solution: '',
    workDelivered: '',
    techStack: '',
    liveUrl: '',
    driveLink: '',
    feedback: '',
    feedbackAuthor: '',
    metrics: '',
    published: false,
  });

  const [idTouched, setIdTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (projectToEdit) {
      setFormData({
        name: projectToEdit.name || '',
        id: projectToEdit.id || '',
        category: projectToEdit.category || 'AI & SaaS',
        status: projectToEdit.status || 'Completed & Scaled',
        summary: projectToEdit.summary || '',
        problem: projectToEdit.problem || '',
        solution: projectToEdit.solution || '',
        workDelivered: projectToEdit.workDelivered || '',
        techStack: Array.isArray(projectToEdit.techStack)
          ? projectToEdit.techStack.join(', ')
          : String(projectToEdit.techStack || ''),
        liveUrl: projectToEdit.liveUrl || '',
        driveLink: projectToEdit.driveLink || '',
        feedback: projectToEdit.feedback || '',
        feedbackAuthor: projectToEdit.feedbackAuthor || '',
        metrics: projectToEdit.metrics || '',
        published: projectToEdit.published ?? true,
      });
      setIdTouched(true);
    } else {
      setFormData({
        name: '',
        id: '',
        category: 'AI & SaaS',
        status: 'Completed & Scaled',
        summary: '',
        problem: '',
        solution: '',
        workDelivered: '',
        techStack: '',
        liveUrl: '',
        driveLink: '',
        feedback: '',
        feedbackAuthor: '',
        metrics: '',
        published: false,
      });
      setIdTouched(false);
    }
    setError(null);
  }, [projectToEdit, isOpen]);

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    setFormData((prev) => {
      const updated = { ...prev, name: val };
      if (!idTouched && !isEdit) {
        updated.id = val
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '');
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side verification that every single required text field is non-empty
    for (const [key, value] of Object.entries(formData)) {
      if (key === 'published' || key === 'driveLink') continue;
      if (!value || !String(value).trim()) {
        setError(`Please fill in the required field: "${key}". Every field is mandatory.`);
        return;
      }
    }

    setSubmitting(true);

    try {
      const url = isEdit
        ? `/api/admin/projects/${projectToEdit.id}`
        : '/api/admin/projects';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || `Failed to ${isEdit ? 'update' : 'publish'} project.`);
        setSubmitting(false);
        return;
      }

      onSuccess(data.project, isEdit);
      onClose();
    } catch {
      setError(`A network or server error occurred while ${isEdit ? 'updating' : 'publishing'} project.`);
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <div>
            <h2 className="admin-modal-title">
              {isEdit ? `Edit Project: ${projectToEdit.name}` : 'Add New Project'}
            </h2>
            <p className="admin-modal-subtitle">
              All 13 fields are required at the form level to match the production directory schema.
            </p>
          </div>
          <button type="button" className="admin-modal-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        {error && (
          <div className="admin-alert-error" style={{ margin: '16px 24px 0' }}>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-modal-form">
          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Project Name <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. NeuroPulse AI"
                value={formData.name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Unique Slug / Identifier <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                disabled={isEdit}
                placeholder="e.g. neuropulse"
                value={formData.id}
                onChange={(e) => {
                  setIdTouched(true);
                  setFormData({ ...formData, id: e.target.value });
                }}
                style={isEdit ? { backgroundColor: 'var(--bg-subtle)', cursor: 'not-allowed' } : undefined}
              />
              <span className="form-helper">
                {isEdit ? 'Slug cannot be modified after initial creation.' : 'Used for route keys and database indexing.'}
              </span>
            </div>
          </div>

          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Category <span className="required-star">*</span>
              </label>
              <select
                className="form-input"
                required
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="AI & SaaS">AI & SaaS</option>
                <option value="HealthTech">HealthTech</option>
                <option value="ClimateTech">ClimateTech</option>
                <option value="FinTech">FinTech</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Project Status <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. Completed & Scaled, Ongoing / Growth Phase"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Editorial Summary <span className="required-star">*</span>
            </label>
            <textarea
              className="form-input"
              rows={2}
              required
              placeholder="One-line summary for project cards and previews..."
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            />
          </div>

          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                The Problem <span className="required-star">*</span>
              </label>
              <textarea
                className="form-input"
                rows={3}
                required
                placeholder="What critical founder/market friction was this project addressing?"
                value={formData.problem}
                onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                The Solution <span className="required-star">*</span>
              </label>
              <textarea
                className="form-input"
                rows={3}
                required
                placeholder="How did Fund The Idea match this founder with capital, engineering, or legal partners?"
                value={formData.solution}
                onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Work Delivered <span className="required-star">*</span>
            </label>
            <textarea
              className="form-input"
              rows={2}
              required
              placeholder="e.g. High-throughput ingestion pipeline, enterprise SSO, fine-tuned retrieval pipeline..."
              value={formData.workDelivered}
              onChange={(e) => setFormData({ ...formData, workDelivered: e.target.value })}
            />
          </div>

          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Tech Stack (Comma-separated) <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. Python, FastAPI, Next.js, pgvector, Docker"
                value={formData.techStack}
                onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Live URL <span className="required-star">*</span>
              </label>
              <input
                type="url"
                className="form-input"
                required
                placeholder="https://yourproject.example.com"
                value={formData.liveUrl}
                onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Google Drive Image Link (Primary)
            </label>
            <input
              type="url"
              className="form-input"
              placeholder="https://drive.google.com/file/d/.../view?usp=sharing"
              value={formData.driveLink}
              onChange={(e) => setFormData({ ...formData, driveLink: e.target.value })}
            />
            <span className="form-helper">
              Optional. Paste a public Google Drive share link (&ldquo;Anyone with the link&rdquo;). Falls back to /new images/ when blank or unreachable.
            </span>
          </div>

          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Founder Feedback / Testimonial <span className="required-star">*</span>
              </label>
              <textarea
                className="form-input"
                rows={3}
                required
                placeholder="Quote from the founder regarding Fund The Idea..."
                value={formData.feedback}
                onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Feedback Author & Title <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. Dr. Aris Thorne, Founder & CEO"
                value={formData.feedbackAuthor}
                onChange={(e) => setFormData({ ...formData, feedbackAuthor: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Key Metrics <span className="required-star">*</span>
            </label>
            <input
              type="text"
              className="form-input"
              required
              placeholder="e.g. 22 Enterprise Clients · $64K MRR · 78% Search Latency Reduction"
              value={formData.metrics}
              onChange={(e) => setFormData({ ...formData, metrics: e.target.value })}
            />
          </div>

          <div
            className="form-group"
            style={{
              padding: '14px 16px',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px',
              marginTop: '8px',
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', margin: 0 }}>
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                style={{ width: '18px', height: '18px', accentColor: 'var(--brand-primary)', cursor: 'pointer' }}
              />
              <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                Publish immediately to public website
              </span>
            </label>
            <p style={{ margin: '6px 0 0 28px', fontSize: '0.78125rem', color: 'var(--text-muted)' }}>
              {formData.published
                ? 'Visible publicly on the home page and /projects immediately upon saving.'
                : 'Hidden from public visitors (saved as an unpublished draft in the Admin Console).'}
            </p>
          </div>

          <div className="admin-modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? isEdit
                  ? 'Saving Changes...'
                  : 'Creating Project...'
                : isEdit
                ? 'Save Project Changes →'
                : formData.published
                ? 'Create & Publish Project →'
                : 'Create Project as Draft →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
