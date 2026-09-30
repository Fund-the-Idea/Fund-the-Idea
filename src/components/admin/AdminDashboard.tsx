'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project, Partner, IdeaSubmission } from '@/types';
import { AddProjectModal } from './AddProjectModal';
import { AddPartnerModal } from './AddPartnerModal';
import { ViewIdeaModal } from './ViewIdeaModal';
import { ProjectModal } from '@/components/modals/ProjectModal';
import { PartnerModal } from '@/components/modals/PartnerModal';

interface AdminDashboardProps {
  initialProjects: Project[];
  initialPartners: Partner[];
  initialIdeas: IdeaSubmission[];
  adminEmail: string;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  initialProjects,
  initialPartners,
  initialIdeas = [],
  adminEmail,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'partners' | 'ideas'>('projects');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [partners, setPartners] = useState<Partner[]>(initialPartners);
  const [ideas, setIdeas] = useState<IdeaSubmission[]>(initialIdeas);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshingIdeas, setRefreshingIdeas] = useState(false);

  // Modals state
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);
  const [partnerToEdit, setPartnerToEdit] = useState<Partner | null>(null);

  // View modal state
  const [viewProject, setViewProject] = useState<Project | null>(null);
  const [viewPartner, setViewPartner] = useState<Partner | null>(null);
  const [viewIdea, setViewIdea] = useState<IdeaSubmission | null>(null);

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'project' | 'partner' | 'idea';
    id: string;
    name: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // Feedback notifications
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // proceed to logout state
    }
    onLogout();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    const { type, id, name } = deleteTarget;

    try {
      const endpoint =
        type === 'project'
          ? `/api/admin/projects/${id}`
          : type === 'partner'
          ? `/api/admin/partners/${id}`
          : `/api/admin/ideas/${id}`;
      const res = await fetch(endpoint, { method: 'DELETE' });

      if (!res.ok) {
        const data = await res.json();
        showNotification(data.error || `Failed to delete ${type}.`, 'error');
        setDeleting(false);
        setDeleteTarget(null);
        return;
      }

      if (type === 'project') {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      } else if (type === 'partner') {
        setPartners((prev) => prev.filter((p) => p.id !== id));
      } else {
        setIdeas((prev) => prev.filter((i) => i.id !== id));
      }

      showNotification(`Successfully deleted "${name}" from the database.`, 'success');
    } catch {
      showNotification(`A server error occurred while deleting ${type}.`, 'error');
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const handleToggleProjectPublish = async (id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    setTogglingId(id);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json();
        showNotification(data.error || 'Failed to update publication status.', 'error');
        return;
      }

      const data = await res.json();
      const updatedProject: Project = data.project;
      setProjects((prev) => prev.map((p) => (p.id === id ? updatedProject : p)));
      showNotification(
        newStatus
          ? `Project "${updatedProject.name}" is now published and live on the public website!`
          : `Project "${updatedProject.name}" has been unpublished and is now hidden from the public.`,
        'success'
      );
    } catch {
      showNotification('A server error occurred while updating project publication status.', 'error');
    } finally {
      setTogglingId(null);
    }
  };

  const handleTogglePartnerPublish = async (id: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    setTogglingId(id);
    try {
      const res = await fetch(`/api/admin/partners/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json();
        showNotification(data.error || 'Failed to update publication status.', 'error');
        return;
      }

      const data = await res.json();
      const updatedPartner: Partner = data.partner;
      setPartners((prev) => prev.map((p) => (p.id === id ? updatedPartner : p)));
      showNotification(
        newStatus
          ? `Partner "${updatedPartner.name}" is now published and live on the public website!`
          : `Partner "${updatedPartner.name}" has been unpublished and is now hidden from the public.`,
        'success'
      );
    } catch {
      showNotification('A server error occurred while updating partner publication status.', 'error');
    } finally {
      setTogglingId(null);
    }
  };

  const handleIdeaStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/ideas/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        const data = await res.json();
        showNotification(data.error || 'Failed to update idea status.', 'error');
        return;
      }

      const data = await res.json();
      const updatedIdea: IdeaSubmission = data.idea || data;
      setIdeas((prev) => prev.map((item) => (item.id === id ? updatedIdea : item)));
      if (viewIdea && viewIdea.id === id) {
        setViewIdea(updatedIdea);
      }
      showNotification(`Idea status updated to "${newStatus}".`, 'success');
    } catch {
      showNotification('A server error occurred while updating status.', 'error');
    }
  };

  const handleRefreshIdeas = async () => {
    setRefreshingIdeas(true);
    try {
      const res = await fetch('/api/admin/ideas');
      if (res.ok) {
        const data = await res.json();
        setIdeas(data.ideas || data || []);
        showNotification('Idea submissions refreshed from database.', 'success');
      } else {
        showNotification('Failed to refresh ideas.', 'error');
      }
    } catch {
      showNotification('An error occurred while refreshing ideas.', 'error');
    } finally {
      setRefreshingIdeas(false);
    }
  };

  // Filtered lists
  const filteredProjects = projects.filter((p) => {
    const q = searchQuery.toLowerCase();
    const pubStatus = p.published ? 'published live' : 'unpublished draft hidden';
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.status.toLowerCase().includes(q) ||
      pubStatus.includes(q)
    );
  });

  const filteredPartners = partners.filter((p) => {
    const q = searchQuery.toLowerCase();
    const pubStatus = p.published ? 'published live' : 'unpublished draft hidden';
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q) ||
      pubStatus.includes(q)
    );
  });

  const filteredIdeas = ideas.filter((i) => {
    const q = searchQuery.toLowerCase();
    return (
      i.name.toLowerCase().includes(q) ||
      i.email.toLowerCase().includes(q) ||
      i.phone.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q) ||
      i.message.toLowerCase().includes(q) ||
      i.status.toLowerCase().includes(q)
    );
  });

  const newIdeasCount = ideas.filter((i) => i.status === 'New').length;

  return (
    <div className="admin-dashboard-container">
      {/* Admin Dedicated Topbar */}
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div className="admin-topbar-brand">
            <Image src="/icon.png" alt="Fund The Idea" width={28} height={28} className="brand-logo-img" />
            <div className="admin-topbar-title-group">
              <span className="admin-brand-title">Fund The Idea</span>
              <span className="admin-badge-portal">Admin Console</span>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <Link href="/" target="_blank" className="btn btn-secondary btn-sm" title="Open public home page">
              Open Public Site ↗
            </Link>
            <div className="admin-user-pill" title={`Logged in as ${adminEmail}`}>
              <span className="admin-user-email">{adminEmail}</span>
            </div>
            <button type="button" onClick={handleLogout} className="btn btn-secondary btn-sm">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="admin-main">
        <div className="container">
          {notification && (
            <div
              className={notification.type === 'success' ? 'admin-alert-success' : 'admin-alert-error'}
              role="status"
              style={{ marginBottom: '24px' }}
            >
              <span>{notification.message}</span>
              <button
                type="button"
                onClick={() => setNotification(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: 'auto', fontWeight: 'bold' }}
              >
                &times;
              </button>
            </div>
          )}

          {/* Controls Bar */}
          <div className="admin-controls-card">
            <div className="admin-tabs">
              <button
                type="button"
                className={`admin-tab ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('projects');
                  setSearchQuery('');
                }}
              >
                Projects <span className="admin-tab-count">{projects.length}</span>
              </button>
              <button
                type="button"
                className={`admin-tab ${activeTab === 'partners' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('partners');
                  setSearchQuery('');
                }}
              >
                Partners <span className="admin-tab-count">{partners.length}</span>
              </button>
              <button
                type="button"
                className={`admin-tab ${activeTab === 'ideas' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('ideas');
                  setSearchQuery('');
                }}
              >
                New Ideas{' '}
                <span
                  className="admin-tab-count"
                  style={
                    newIdeasCount > 0
                      ? { backgroundColor: 'var(--brand-danger)', color: '#fff' }
                      : {}
                  }
                >
                  {newIdeasCount > 0 ? `${newIdeasCount} new` : ideas.length}
                </span>
              </button>
            </div>

            <div className="admin-actions-bar">
              <div className="admin-search-wrapper">
                <input
                  type="text"
                  className="form-input admin-search-input"
                  placeholder={
                    activeTab === 'ideas'
                      ? 'Filter ideas by founder, email, category, or pitch...'
                      : `Filter ${activeTab} by title, category, or slug...`
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {activeTab === 'ideas' ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleRefreshIdeas}
                  disabled={refreshingIdeas}
                  title="Refresh idea submissions from database"
                >
                  {refreshingIdeas ? 'Refreshing...' : '↻ Refresh Ideas'}
                </button>
              ) : activeTab === 'projects' ? (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setProjectToEdit(null);
                    setIsAddProjectOpen(true);
                  }}
                >
                  + Add Project
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setPartnerToEdit(null);
                    setIsAddPartnerOpen(true);
                  }}
                >
                  + Add Partner
                </button>
              )}
            </div>
          </div>

          {/* PROJECTS DIRECTORY TABLE */}
          {activeTab === 'projects' && (
            <div className="admin-table-card">
              <div className="admin-table-header">
                <h3>Projects Directory ({filteredProjects.length})</h3>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="admin-empty-state">
                  <p>No projects match your filter query.</p>
                </div>
              ) : (
                <div className="admin-table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Project Name / Slug</th>
                        <th>Category</th>
                        <th>Visibility</th>
                        <th>Status</th>
                        <th>Tech Stack</th>
                        <th>Key Metrics</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProjects.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <div className="admin-item-primary">{p.name}</div>
                            <div className="admin-item-slug">slug: /{p.id}</div>
                          </td>
                          <td>
                            <span className="admin-pill-tag">{p.category}</span>
                          </td>
                          <td>
                            {p.published ? (
                              <span className="admin-pill-published" title="Live and visible on public website">
                                ● Published
                              </span>
                            ) : (
                              <span className="admin-pill-unpublished" title="Hidden from public website (Draft)">
                                ○ Unpublished
                              </span>
                            )}
                          </td>
                          <td>
                            <span className="admin-pill-status">{p.status}</span>
                          </td>
                          <td>
                            <div className="admin-tech-stack">
                              {p.techStack.slice(0, 3).map((t) => (
                                <span key={t} className="admin-tech-chip">
                                  {t}
                                </span>
                              ))}
                              {p.techStack.length > 3 && (
                                <span className="admin-tech-chip">+{p.techStack.length - 3}</span>
                              )}
                            </div>
                          </td>
                          <td>
                            <div className="admin-item-metrics">{p.metrics}</div>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div className="admin-row-actions">
                              <button
                                type="button"
                                className={`btn btn-xs ${p.published ? 'btn-secondary' : 'btn-primary'}`}
                                onClick={() => handleToggleProjectPublish(p.id, !!p.published)}
                                disabled={togglingId === p.id}
                                title={p.published ? 'Hide from public website' : 'Publish to live website'}
                              >
                                {togglingId === p.id
                                  ? '...'
                                  : p.published
                                  ? 'Unpublish'
                                  : 'Publish'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-xs"
                                onClick={() => setViewProject(p)}
                              >
                                View
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-xs"
                                onClick={() => {
                                  setProjectToEdit(p);
                                  setIsAddProjectOpen(true);
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-xs"
                                onClick={() =>
                                  setDeleteTarget({
                                    type: 'project',
                                    id: p.id,
                                    name: p.name,
                                  })
                                }
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* PARTNERS DIRECTORY TABLE */}
          {activeTab === 'partners' && (
            <div className="admin-table-card">
              <div className="admin-table-header">
                <h3>Partners Directory ({filteredPartners.length})</h3>
              </div>

              {filteredPartners.length === 0 ? (
                <div className="admin-empty-state">
                  <p>No partners match your filter query.</p>
                </div>
              ) : (
                <div className="admin-table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Partner / Slug</th>
                        <th>Category</th>
                        <th>Visibility</th>
                        <th>Badge / Tag</th>
                        <th>Track Record & Stats</th>
                        <th>Website</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPartners.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              {p.logoUrl && (
                                <img
                                  src={p.logoUrl}
                                  alt=""
                                  style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}
                                />
                              )}
                              <div>
                                <div className="admin-item-primary">{p.name}</div>
                                <div className="admin-item-slug">slug: /{p.id}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="admin-pill-tag">{p.category}</span>
                          </td>
                          <td>
                            {p.published ? (
                              <span className="admin-pill-published" title="Live and visible on public website">
                                ● Published
                              </span>
                            ) : (
                              <span className="admin-pill-unpublished" title="Hidden from public website (Draft)">
                                ○ Unpublished
                              </span>
                            )}
                          </td>
                          <td>
                            <span className="admin-pill-status">{p.tag}</span>
                          </td>
                          <td>
                            <div className="admin-item-metrics">{p.stats}</div>
                          </td>
                          <td>
                            <a
                              href={p.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="admin-link"
                            >
                              Visit ↗
                            </a>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div className="admin-row-actions">
                              <button
                                type="button"
                                className={`btn btn-xs ${p.published ? 'btn-secondary' : 'btn-primary'}`}
                                onClick={() => handleTogglePartnerPublish(p.id, !!p.published)}
                                disabled={togglingId === p.id}
                                title={p.published ? 'Hide from public website' : 'Publish to live website'}
                              >
                                {togglingId === p.id
                                  ? '...'
                                  : p.published
                                  ? 'Unpublish'
                                  : 'Publish'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-xs"
                                onClick={() => setViewPartner(p)}
                              >
                                View
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-xs"
                                onClick={() => {
                                  setPartnerToEdit(p);
                                  setIsAddPartnerOpen(true);
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-xs"
                                onClick={() =>
                                  setDeleteTarget({
                                    type: 'partner',
                                    id: p.id,
                                    name: p.name,
                                  })
                                }
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* NEW IDEAS DIRECTORY TABLE */}
          {activeTab === 'ideas' && (
            <div className="admin-table-card">
              <div className="admin-table-header">
                <div>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                    Founder Ideas & Submissions ({filteredIdeas.length})
                  </h3>
                  <span className="text-muted" style={{ fontSize: '0.8125rem' }}>
                    Leads and venture pitches submitted through the public contact form
                  </span>
                </div>
                {newIdeasCount > 0 && (
                  <span className="admin-pill-new">
                    {newIdeasCount} awaiting review
                  </span>
                )}
              </div>

              {filteredIdeas.length === 0 ? (
                <div className="admin-empty-state">
                  <p>No idea submissions match your filter query.</p>
                </div>
              ) : (
                <div className="admin-table-scroll">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Founder & Contact</th>
                        <th>Vertical / Category</th>
                        <th>Idea Pitch / Excerpt</th>
                        <th>Status</th>
                        <th>Submitted Date</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredIdeas.map((idea) => {
                        const formattedDate = new Date(idea.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        });

                        return (
                          <tr key={idea.id}>
                            <td>
                              <div className="admin-item-primary">{idea.name}</div>
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                <a href={`mailto:${idea.email}`} className="admin-link">
                                  {idea.email}
                                </a>
                                {' · '}
                                <span>{idea.phone}</span>
                              </div>
                            </td>
                            <td>
                              <span className="admin-pill-tag">{idea.category}</span>
                            </td>
                            <td style={{ maxWidth: '300px' }}>
                              <p
                                style={{
                                  margin: 0,
                                  fontSize: '0.84rem',
                                  color: 'var(--text-secondary)',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                }}
                                title={idea.message}
                              >
                                {idea.message}
                              </p>
                            </td>
                            <td>
                              <span
                                className={
                                  idea.status === 'New' ? 'admin-pill-new' : 'admin-pill-reviewed'
                                }
                              >
                                {idea.status}
                              </span>
                            </td>
                            <td style={{ whiteSpace: 'nowrap', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                              {formattedDate}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div className="admin-row-actions">
                                <button
                                  type="button"
                                  className="btn btn-secondary btn-xs"
                                  onClick={() => setViewIdea(idea)}
                                >
                                  View Details
                                </button>
                                {idea.status === 'New' ? (
                                  <button
                                    type="button"
                                    className="btn btn-secondary btn-xs"
                                    onClick={() => handleIdeaStatusChange(idea.id, 'Reviewed')}
                                    title="Mark as Reviewed"
                                  >
                                    Mark Reviewed
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    className="btn btn-secondary btn-xs"
                                    onClick={() => handleIdeaStatusChange(idea.id, 'New')}
                                    title="Mark as New"
                                  >
                                    Mark New
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="btn btn-danger btn-xs"
                                  onClick={() =>
                                    setDeleteTarget({
                                      type: 'idea',
                                      id: idea.id,
                                      name: `${idea.name}'s Idea (${idea.category})`,
                                    })
                                  }
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Add / Edit Project Modal */}
      <AddProjectModal
        isOpen={isAddProjectOpen}
        projectToEdit={projectToEdit}
        onClose={() => {
          setIsAddProjectOpen(false);
          setProjectToEdit(null);
        }}
        onSuccess={(savedProj, isEdit) => {
          if (isEdit) {
            setProjects((prev) => prev.map((p) => (p.id === savedProj.id ? savedProj : p)));
            showNotification(`Project "${savedProj.name}" updated successfully!`);
          } else {
            setProjects((prev) => [savedProj, ...prev]);
            showNotification(`Project "${savedProj.name}" created and synced to live website!`);
          }
          setProjectToEdit(null);
        }}
      />

      {/* Add / Edit Partner Modal */}
      <AddPartnerModal
        isOpen={isAddPartnerOpen}
        partnerToEdit={partnerToEdit}
        onClose={() => {
          setIsAddPartnerOpen(false);
          setPartnerToEdit(null);
        }}
        onSuccess={(savedPartner, isEdit) => {
          if (isEdit) {
            setPartners((prev) => prev.map((p) => (p.id === savedPartner.id ? savedPartner : p)));
            showNotification(`Partner "${savedPartner.name}" updated successfully!`);
          } else {
            setPartners((prev) => [savedPartner, ...prev]);
            showNotification(`Partner "${savedPartner.name}" created and synced to live website!`);
          }
          setPartnerToEdit(null);
        }}
      />

      {/* Preview Modals */}
      <ProjectModal
        project={viewProject}
        isOpen={!!viewProject}
        onClose={() => setViewProject(null)}
        onSelectCategory={() => {}}
      />

      <PartnerModal
        partner={viewPartner}
        isOpen={!!viewPartner}
        onClose={() => setViewPartner(null)}
        onSelectCategory={() => {}}
      />

      {/* View Idea Modal */}
      <ViewIdeaModal
        idea={viewIdea}
        isOpen={!!viewIdea}
        onClose={() => setViewIdea(null)}
        onStatusChange={handleIdeaStatusChange}
        onDelete={(idea) =>
          setDeleteTarget({
            type: 'idea',
            id: idea.id,
            name: `${idea.name}'s Idea submission`,
          })
        }
      />

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="admin-modal-overlay" onClick={() => !deleting && setDeleteTarget(null)}>
          <div className="admin-delete-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="admin-delete-header">
              <div className="admin-delete-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" />
                </svg>
              </div>
              <h3 className="admin-delete-title">
                Delete {deleteTarget.type === 'project' ? 'Project' : deleteTarget.type === 'partner' ? 'Partner' : 'Idea Submission'}
              </h3>
            </div>

            <p className="admin-delete-text">
              Are you sure you want to permanently remove <strong>{deleteTarget.name}</strong> from the database?
            </p>
            <p className="admin-delete-warning">
              {deleteTarget.type === 'idea'
                ? 'This action permanently removes the idea submission and founder details from Supabase.'
                : 'This action immediately removes the record from Supabase PostgreSQL and updates the live website.'}
            </p>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Removing...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
