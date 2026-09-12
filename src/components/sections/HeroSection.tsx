'use client';

import React from 'react';
import { HERO_METRICS } from '@/data/content';
import { Button } from '@/components/ui/Button';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

interface HeroSectionProps {
  onSelectCategory: (category: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectCategory }) => {
  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleIdeaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelectCategory('Idea Support');
    handleScrollTo('contact');
  };

  const handleInvestorClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelectCategory('Investment');
    handleScrollTo('contact');
  };

  const handleProjectsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    handleScrollTo('projects');
  };

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-container">
          <h1 className="hero-title">Connecting ideas with capital, developers, and advisors.</h1>
          <p className="hero-description">
            If you have a strong concept but lack money, a development team, or marketing support, Fund
            The Idea helps connect your idea with the right partners. If you have capital or engineering
            capacity, we bring you vetted opportunities ready to build.
          </p>

          <div className="hero-cta-group">
            <Button variant="primary" onClick={handleIdeaClick}>
              Submit an Idea
            </Button>
            <a href="#projects" className="text-link" onClick={handleProjectsClick}>
              Explore Funded Projects &rarr;
            </a>
            <Button variant="secondary" onClick={handleInvestorClick}>
              Investor Inquiries
            </Button>
          </div>

          <div className="hero-metrics-strip">
            {HERO_METRICS.map((metric, idx) => (
              <div key={metric.label} className="metric-col">
                <span className="metric-val">
                  <AnimatedCounter value={metric.value} delay={idx * 120} duration={1900} />
                </span>
                <span className="metric-lbl">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
