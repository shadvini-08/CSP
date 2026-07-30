import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const ReviewExisting: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      <PageHeader
        badgeText="Architecture Audit & Review"
        title="Review Existing"
        gradientTitle="Deployment"
        description="Submit existing CloudFormation templates, Terraform configurations, or service inventories to analyze against architectural best practices."
      >
        <button onClick={() => navigate('/')} className="btn btn-outline">
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </PageHeader>

      {/* Clean Placeholder Container */}
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '18px',
          background: 'rgba(99, 102, 241, 0.15)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem'
        }}>
          <ShieldCheck size={32} color="#a78bfa" />
        </div>

        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem' }}>
          Architecture Review Workspace
        </h3>
        <p style={{ color: '#9ca3af', maxWidth: '500px', margin: '0 auto 2rem', fontSize: '0.95rem' }}>
          This page will allow users to upload or input existing architecture specs to run deterministic conflict detection and anti-pattern scans.
        </p>

        <div className="badge badge-amber" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
          Ready for Existing Architecture Audit Integration
        </div>
      </div>
    </div>
  );
};
