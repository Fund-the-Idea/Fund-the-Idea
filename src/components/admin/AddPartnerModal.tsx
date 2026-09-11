'use client';

import React, { useState, useEffect } from 'react';
import { Partner } from '@/types';

interface AddPartnerModalProps {
  isOpen: boolean;
  partnerToEdit?: Partner | null;
  onClose: () => void;
  onSuccess: (partner: Partner, isEdit: boolean) => void;
}

export const AddPartnerModal: React.FC<AddPartnerModalProps> = ({
  isOpen,
  partnerToEdit,
  onClose,
  onSuccess,
}) => {
  const isEdit = !!partnerToEdit;

  const [formData, setFormData] = useState({
    name: '',
    id: '',
    category: 'Venture Capital',
    tag: '',
    shortDesc: '',
    fullProfile: '',
    services: '',
    collaboration: '',
    stats: '',
    website: '',
    published: false,
  });

  const [idTouched, setIdTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (partnerToEdit) {
      setFormData({
        name: partnerToEdit.name || '',
        id: partnerToEdit.id || '',
        category: partnerToEdit.category || 'Venture Capital',
        tag: partnerToEdit.tag || '',
        shortDesc: partnerToEdit.shortDesc || '',
        fullProfile: partnerToEdit.fullProfile || '',
        services: partnerToEdit.services || '',
        collaboration: partnerToEdit.collaboration || '',
        stats: partnerToEdit.stats || '',
        website: partnerToEdit.website || '',
        published: partnerToEdit.published ?? true,
      });
      setIdTouched(true);
    } else {
      setFormData({
        name: '',
        id: '',
        category: 'Venture Capital',
        tag: '',
        shortDesc: '',
        fullProfile: '',
        services: '',
        collaboration: '',
        stats: '',
        website: '',
        published: false,
      });
      setIdTouched(false);
    }
    setError(null);
  }, [partnerToEdit, isOpen]);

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
      if (key === 'published') continue;
      if (!value || !String(value).trim()) {
        setError(`Please fill in the required field: "${key}". Every field is mandatory.`);
        return;
      }
    }

    setSubmitting(true);

    try {
      const url = isEdit
        ? `/api/admin/partners/${partnerToEdit.id}`
        : '/api/admin/partners';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || `Failed to ${isEdit ? 'update' : 'register'} partner.`);
        setSubmitting(false);
        return;
      }

      onSuccess(data.partner, isEdit);
      onClose();
    } catch {
      setError(`A network or server error occurred while ${isEdit ? 'updating' : 'registering'} partner.`);
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <div>
            <h2 className="admin-modal-title">
              {isEdit ? `Edit Partner: ${partnerToEdit.name}` : 'Add New Partner'}
            </h2>
            <p className="admin-modal-subtitle">
              All 10 fields are required at the form level to match the production ecosystem directory.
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
                Partner / Fund / Studio Name <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. Apex Horizon Capital"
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
                placeholder="e.g. apex-horizon"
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
                <option value="Venture Capital">Venture Capital</option>
                <option value="Tech & AI Lab">Tech & AI Lab</option>
                <option value="Product Studio">Product Studio</option>
                <option value="Growth Agency">Growth Agency</option>
                <option value="Legal & Mentorship">Legal & Mentorship</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                Badge / Tag <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. Early Stage Fund, AI Architecture"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Short Description <span className="required-star">*</span>
            </label>
            <textarea
              className="form-input"
              rows={2}
              required
              placeholder="Concise overview displayed on directory cards..."
              value={formData.shortDesc}
              onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Full Profile Description <span className="required-star">*</span>
            </label>
            <textarea
              className="form-input"
              rows={3}
              required
              placeholder="In-depth profile covering fund thesis, technical capabilities, or advisory scope..."
              value={formData.fullProfile}
              onChange={(e) => setFormData({ ...formData, fullProfile: e.target.value })}
            />
          </div>

          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Services Delivered <span className="required-star">*</span>
              </label>
              <textarea
                className="form-input"
                rows={3}
                required
                placeholder="e.g. Direct seed equity, follow-on syndicate syndication, cap table advisory..."
                value={formData.services}
                onChange={(e) => setFormData({ ...formData, services: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Collaboration Model <span className="required-star">*</span>
              </label>
              <textarea
                className="form-input"
                rows={3}
                required
                placeholder="e.g. Co-invests in Fund The Idea batch winners with accelerated diligence fast tracks..."
                value={formData.collaboration}
                onChange={(e) => setFormData({ ...formData, collaboration: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-grid-2">
            <div className="form-group">
              <label className="form-label">
                Highlight Stats <span className="required-star">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                required
                placeholder="e.g. $140M AUM · 64 Portfolio Companies · 4 Exits"
                value={formData.stats}
                onChange={(e) => setFormData({ ...formData, stats: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Official Website URL <span className="required-star">*</span>
              </label>
              <input
                type="url"
                className="form-input"
                required
                placeholder="https://partner.example.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>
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
                ? 'Visible publicly on the home page and /partners immediately upon saving.'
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
                  : 'Registering Partner...'
                : isEdit
                ? 'Save Partner Changes →'
                : formData.published
                ? 'Register & Publish Partner →'
                : 'Register Partner as Draft →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
