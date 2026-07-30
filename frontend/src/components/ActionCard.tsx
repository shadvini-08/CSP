import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface ActionCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  to: string;
  badge?: string;
  features?: string[];
  accentColor?: string;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  title,
  subtitle,
  description,
  icon: Icon,
  to,
  badge,
  features,
  accentColor = '#3b82f6',
}) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(to)}
      className="glass-panel"
      style={{
        padding: '2rem',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        height: '100%'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = accentColor;
        e.currentTarget.style.boxShadow = `0 12px 30px -5px ${accentColor}33`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.37)';
      }}
    >
      {/* Background Subtle Ambient Glow */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        right: '-40px',
        width: '140px',
        height: '140px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${accentColor}25 0%, transparent 70%)`,
        pointerEvents: 'none'
      }} />

      <div>
        {/* Header Row with Icon & Badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div style={{
            background: `rgba(${accentColor === '#3b82f6' ? '59, 130, 246' : '99, 102, 241'}, 0.15)`,
            padding: '0.85rem',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `1px solid ${accentColor}40`
          }}>
            <Icon size={28} color={accentColor} />
          </div>

          {badge && (
            <span className="badge" style={{ borderColor: `${accentColor}50`, color: accentColor, background: `${accentColor}15` }}>
              {badge}
            </span>
          )}
        </div>

        {/* Titles & Descriptions */}
        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
          {subtitle}
        </div>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
          {title}
        </h3>
        <p style={{ color: '#9ca3af', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          {description}
        </p>

        {/* Feature List */}
        {features && features.length > 0 && (
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
            {features.map((feat, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#d1d5db' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: accentColor, display: 'inline-block' }} />
                {feat}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* CTA Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: accentColor, fontSize: '0.95rem', marginTop: '1rem' }}>
        <span>Get Started</span>
        <ArrowRight size={18} />
      </div>
    </div>
  );
};
