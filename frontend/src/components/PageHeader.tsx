import React from 'react';

interface PageHeaderProps {
  badgeText?: string;
  title: string;
  gradientTitle?: string;
  description: string;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badgeText,
  title,
  gradientTitle,
  description,
  children,
}) => {
  return (
    <div style={{ marginBottom: '2.5rem' }} className="animate-fade-in">
      {badgeText && (
        <div style={{ marginBottom: '0.75rem' }}>
          <span className="badge">{badgeText}</span>
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#f3f4f6', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
            {title} {gradientTitle && <span className="gradient-text">{gradientTitle}</span>}
          </h1>
          <p style={{ color: '#9ca3af', fontSize: '1.05rem', marginTop: '0.5rem', maxWidth: '650px' }}>
            {description}
          </p>
        </div>
        {children && <div>{children}</div>}
      </div>
    </div>
  );
};
