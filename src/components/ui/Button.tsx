'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'link';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  href?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  asLink = false,
  href,
  className = '',
  children,
  ...props
}) => {
  if (variant === 'link') {
    if (asLink && href) {
      return (
        <a href={href} className={`text-link ${className}`}>
          {children}
        </a>
      );
    }
    return (
      <button type="button" className={`text-link ${className}`} {...props}>
        {children}
      </button>
    );
  }

  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  const sizeClass = size === 'sm' ? 'btn-sm' : '';
  const combinedClasses = `btn ${variantClass} ${sizeClass} ${className}`.trim();

  if (asLink && href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
