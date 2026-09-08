import React from 'react';
import { SERVICES } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';

export const ServicesSection: React.FC = () => {
  return (
    <section className="section-services" id="services">
      <div className="container">
        <div className="section-header-block">
          <SectionIndex>02 / SERVICES</SectionIndex>
          <h2 className="section-heading">What we coordinate</h2>
          <p className="section-subheading">
            Six foundational capabilities we coordinate to turn concepts into sustainable ventures.
          </p>
        </div>

        <div className="services-directory">
          {SERVICES.map((service) => (
            <div key={service.id} className="service-row">
              <div className="service-name">{service.name}</div>
              <div className="service-summary">{service.summary}</div>
              <div className="service-deliverables-text">
                <strong>Key Scope</strong>
                {service.deliverables}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
