'use client';

import React, { useEffect, useState, useRef } from 'react';

interface ThemeOption {
  id: string;
  name: string;
  subtitle: string;
  primaryColor: string;
  canvasColor: string;
}

interface BgOption {
  id: string;
  label: string;
  icon: string;
}

const THEMES: ThemeOption[] = [
  {
    id: 'navy',
    name: 'Royal Navy & Platinum',
    subtitle: 'Tier-1 Institutional VC',
    primaryColor: '#0B2545',
    canvasColor: '#F8FAFC',
  },
  {
    id: 'swiss',
    name: 'Swiss Monolith Noir',
    subtitle: 'Architectural / Apple Pro',
    primaryColor: '#09090B',
    canvasColor: '#FAFAFA',
  },
  {
    id: 'emerald',
    name: 'Sovereign Emerald',
    subtitle: 'Private Wealth & Reserves',
    primaryColor: '#064E3B',
    canvasColor: '#F7F9F6',
  },
  {
    id: 'obsidian',
    name: 'Obsidian & Gold',
    subtitle: 'Luxury Dark Mode',
    primaryColor: '#C5A880',
    canvasColor: '#090A0C',
  },
  {
    id: 'bordeaux',
    name: 'Bordeaux Cashmere',
    subtitle: 'Editorial Atelier Syndicate',
    primaryColor: '#5C1D24',
    canvasColor: '#FAF7F4',
  },
  {
    id: 'original',
    name: 'Original Sapphire',
    subtitle: 'Baseline System',
    primaryColor: '#0F52BA',
    canvasColor: '#FAF9F6',
  },
];

const BG_OPTIONS: BgOption[] = [
  { id: 'grid', label: 'Grid', icon: '🌐' },
  { id: 'spotlight', label: 'Spotlight', icon: '✨' },
  { id: 'aurora', label: 'Aurora', icon: '🌌' },
  { id: 'dots', label: 'Dots', icon: '⚬' },
  { id: 'clean', label: 'Clean', icon: '⬜' },
];

export const ThemeSwitcher: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<string>('original');
  const [activeBg, setActiveBg] = useState<string>('grid');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('fti_theme');
    if (savedTheme && THEMES.some((t) => t.id === savedTheme)) {
      setActiveTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      const current = document.documentElement.getAttribute('data-theme') || 'original';
      setActiveTheme(current);
    }

    const savedBg = localStorage.getItem('fti_bg');
    if (savedBg && BG_OPTIONS.some((b) => b.id === savedBg)) {
      setActiveBg(savedBg);
      document.documentElement.setAttribute('data-bg', savedBg);
    } else {
      const currentBg = document.documentElement.getAttribute('data-bg') || 'grid';
      setActiveBg(currentBg);
      document.documentElement.setAttribute('data-bg', currentBg);
    }

    // Keyboard shortcut 'T' to toggle theme panel
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      if (e.key === 't' || e.key === 'T') {
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    // Close on click outside
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const selectTheme = (themeId: string) => {
    setActiveTheme(themeId);
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('fti_theme', themeId);
  };

  const selectBg = (bgId: string) => {
    setActiveBg(bgId);
    document.documentElement.setAttribute('data-bg', bgId);
    localStorage.setItem('fti_bg', bgId);
  };

  if (!mounted) return null;

  const currentThemeObj = THEMES.find((t) => t.id === activeTheme) || THEMES[0];
  const currentBgObj = BG_OPTIONS.find((b) => b.id === activeBg) || BG_OPTIONS[0];

  return (
    <aside
      className="theme-switcher-root"
      ref={containerRef}
      aria-label="Executive Design & Atmosphere Switcher"
      style={{ display: 'none' }}
    >
      {isOpen && (
        <div className="theme-switcher-panel" role="dialog" aria-modal="false">
          <div className="theme-switcher-header">
            <h4>Executive Design Palettes</h4>
            <button
              className="theme-switcher-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close palette selector"
              title="Close panel"
            >
              ✕
            </button>
          </div>

          <div className="theme-options-list" role="radiogroup" aria-label="Available Color Themes">
            {THEMES.map((theme) => {
              const isActive = theme.id === activeTheme;
              return (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-option-btn ${isActive ? 'active' : ''}`}
                  onClick={() => selectTheme(theme.id)}
                  role="radio"
                  aria-checked={isActive}
                >
                  <div className="theme-option-left">
                    <div className="theme-chip" aria-hidden="true">
                      <div
                        className="theme-chip-primary"
                        style={{ backgroundColor: theme.primaryColor }}
                      />
                      <div
                        className="theme-chip-canvas"
                        style={{ backgroundColor: theme.canvasColor }}
                      />
                    </div>
                    <div className="theme-meta">
                      <span className="theme-meta-title">{theme.name}</span>
                      <span className="theme-meta-sub">{theme.subtitle}</span>
                    </div>
                  </div>
                  {isActive && <div className="theme-active-icon" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {/* Background Atmosphere Selector */}
          <div className="switcher-section-title">Background Atmosphere</div>
          <div className="bg-mode-row" role="radiogroup" aria-label="Background Atmosphere">
            {BG_OPTIONS.map((bg) => {
              const isActive = bg.id === activeBg;
              return (
                <button
                  key={bg.id}
                  type="button"
                  className={`bg-mode-btn ${isActive ? 'active' : ''}`}
                  onClick={() => selectBg(bg.id)}
                  role="radio"
                  aria-checked={isActive}
                  title={`Apply ${bg.label} Background Atmosphere`}
                >
                  <span style={{ marginRight: '3px' }}>{bg.icon}</span>
                  {bg.label}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: '10px' }}>
            <button
              type="button"
              onClick={() => {
                if (
                  typeof window !== 'undefined' &&
                  (window as unknown as { replayAnimations?: () => void }).replayAnimations
                ) {
                  (window as unknown as { replayAnimations: () => void }).replayAnimations();
                }
              }}
              style={{
                width: '100%',
                padding: '7px 10px',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                transition: 'background-color 0.15s ease',
              }}
            >
              <span>▶</span> Replay Scroll Animations (Slow 1.15s)
            </button>
          </div>

          <div className="theme-switcher-footer">
            <span>Single-click live preview</span>
            <span>
              Press <kbd className="theme-key-badge">T</kbd> to toggle
            </span>
          </div>
        </div>
      )}

      <button
        type="button"
        className="theme-switcher-pill"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        title="Toggle Executive Design Switcher (Press T)"
      >
        <span
          className="swatch-dot"
          style={{ backgroundColor: currentThemeObj.primaryColor }}
          aria-hidden="true"
        />
        <span>{currentThemeObj.name.split(' ')[0]} + {currentBgObj.label}</span>
        <span className="pill-tag">{isOpen ? 'Close' : 'Customize'}</span>
      </button>
    </aside>
  );
};
