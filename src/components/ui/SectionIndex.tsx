import React from 'react';

interface SectionIndexProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionIndex: React.FC<SectionIndexProps> = ({ children, className = '' }) => {
  return <span className={`section-index ${className}`.trim()}>{children}</span>;
};
