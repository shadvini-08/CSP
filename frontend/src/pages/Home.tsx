import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ActionCard } from '../components/ActionCard';
import { Rocket, ShieldCheck, CheckCircle2, Cpu } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <PageHeader
        badgeText="AI-Assisted Architecture Studio"
        title="Design Deployment-Ready Cloud Architecture"
        gradientTitle="Deterministically"
        description="Select optimal cloud services using rigorous engineering rules and validation, guaranteed by deterministic decision logic."
      />

      {/* Two Primary Action Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
      }}>
        <ActionCard
          title="Plan a New Deployment"
          subtitle="Greenfield Architecture"
          description="Start from business and workload requirements to generate a validated, optimal multi-cloud or AWS architecture with IaC templates."
          icon={Rocket}
          to="/new-deployment"
          badge="Recommended"
          accentColor="#3b82f6"
          features={[
            'Input workload scale, SLA & latency goals',
            'Conflict detection & constraint validation',
            'Deterministic service selection engine',
            'IaC generation & AI reasoning breakdown'
          ]}
        />

        <ActionCard
          title="Review Existing Deployment"
          subtitle="Architecture Audit"
          description="Validate existing cloud setups against security, cost, compliance, and scalability rules to detect architectural smells and conflicts."
          icon={ShieldCheck}
          to="/review-existing"
          badge="Audit & Optimize"
          accentColor="#6366f1"
          features={[
            'Ingest existing cloud manifests or specs',
            'Identify anti-patterns & single points of failure',
            'Cross-check against well-architected benchmarks',
            'Actionable remediation recommendations'
          ]}
        />
      </div>

      {/* Trust & Architecture Principles Banner */}
      <div className="glass-panel" style={{ marginTop: '3.5rem', padding: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CheckCircle2 size={20} color="#10b981" />
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f3f4f6' }}>Deterministic Engine</div>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>No hallucinated cloud decisions</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Cpu size={20} color="#3b82f6" />
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f3f4f6' }}>Clean Architecture</div>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Modular & extensible services</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ShieldCheck size={20} color="#6366f1" />
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f3f4f6' }}>AI Explanation Layer</div>
            <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Transparent reasoning & trade-offs</div>
          </div>
        </div>
      </div>
    </div>
  );
};
