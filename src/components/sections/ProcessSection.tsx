import React from 'react';
import { PROCESS_STEPS } from '@/data/content';
import { SectionIndex } from '@/components/ui/SectionIndex';

export const ProcessSection: React.FC = () => {
  return (
    <section className="section-process" id="process">
      <div className="container">
        <div className="section-header-block">
          <SectionIndex>03 / PROCESS</SectionIndex>
          <h2 className="section-heading">How it works</h2>
          <p className="section-subheading">
            A five-stage process from initial idea submission to funded company.
          </p>
        </div>

        <div className="process-flow-cols">
          {PROCESS_STEPS.map((step) => (
            <div key={step.step} className="process-col">
              <span className="process-step-num">{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
