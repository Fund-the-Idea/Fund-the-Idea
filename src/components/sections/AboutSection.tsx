import React from 'react';
import { ABOUT_HURDLES } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';

export const AboutSection: React.FC = () => {
  return (
    <section className="section-about" id="about">
      <div className="container">
        <div className="about-split-layout">
          <div className="about-intro-text">
            <SectionIndex>01 / ABOUT</SectionIndex>
            <h2 className="section-heading">Why Fund The Idea exists</h2>
            <p>
              Millions of good ideas never reach launch because execution requires multiple disciplines at
              once: early capital, software architecture, and customer distribution. Finding all three
              independependently is where most founders get stuck.
            </p>
            <p>
              Fund The Idea brings together idea owners, investors, technical teams, mentors, and marketing
              resources under one working framework. We match concepts with the specific execution partners
              they need to move from an initial proposal to a working product.
            </p>
          </div>

          <div className="hurdles-list">
            {ABOUT_HURDLES.map((hurdle, idx) => (
              <div key={idx} className="hurdle-row">
                <h3>{hurdle.title}</h3>
                <p>{hurdle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
