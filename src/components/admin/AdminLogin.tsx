'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface AdminLoginProps {
  onSuccess: (email: string) => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Authentication failed. Please check your credentials.');
        setLoading(false);
        return;
      }

      onSuccess(email);
    } catch {
      setError('A network or server error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-login-logo">
            <Image
              src="/icon.png"
              alt="Fund The Idea"
              width={40}
              height={40}
              priority
              className="brand-logo-img"
            />
          </div>
          <h1 className="admin-login-title">Admin Console</h1>
          <p className="admin-login-subtitle">
            Restricted access. Authenticate with designated administrator credentials.
          </p>
        </div>

        {error && (
          <div className="admin-alert-error" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="adminEmail" className="form-label">
              Admin Email Address <span className="required-star">*</span>
            </label>
            <input
              id="adminEmail"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. office.fundtheidea@gmail.com"
              required
              autoFocus
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="adminPassword" className="form-label">
              Admin Password <span className="required-star">*</span>
            </label>
            <input
              id="adminPassword"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              required
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
            style={{ marginTop: '8px' }}
          >
            {loading ? 'Verifying Credentials...' : 'Sign In to Console →'}
          </button>
        </form>

        <div className="admin-login-footer">
          <span>Protected by environment cryptographic signing</span>
        </div>
      </div>
    </div>
  );
};
