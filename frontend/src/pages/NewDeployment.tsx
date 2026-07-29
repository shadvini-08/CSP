import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { useNavigate } from 'react-router-dom';
import { Cpu, ArrowLeft, Loader2, AlertTriangle, Send } from 'lucide-react';
import { analyzeArchitecture } from '../services/api';

export const NewDeployment: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await analyzeArchitecture({
        workloadType: 'greenfield',
        requirements: {
          timestamp: new Date().toISOString(),
        },
      });

      // Navigate to Recommendation page, passing the response object
      navigate('/recommendation', { state: { response } });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to connect to backend server. Please ensure SAM local API is running.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        badgeText="Step 1 of 3 — Greenfield Planning"
        title="Plan a New"
        gradientTitle="Deployment"
        description="Submit your initial workload request to trigger the deterministic architecture evaluation engine."
      >
        <button onClick={() => navigate('/')} className="btn btn-outline" disabled={isLoading}>
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </PageHeader>

      <div className="glass-panel" style={{ padding: '3.5rem 2rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '18px',
          background: 'rgba(59, 130, 246, 0.15)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem'
        }}>
          <Cpu size={32} color="#60a5fa" />
        </div>

        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.75rem' }}>
          Initialize Architecture Analysis
        </h3>
        <p style={{ color: '#9ca3af', maxWidth: '520px', margin: '0 auto 2rem', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Clicking below will dispatch a request to the backend Lambda endpoint <code style={{ color: '#60a5fa' }}>POST /analyze</code> to run the initial CloudCompass analysis payload.
        </p>

        {/* Error Alert Box */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#fca5a5',
            padding: '1rem 1.25rem',
            borderRadius: '12px',
            marginBottom: '2rem',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            fontSize: '0.9rem'
          }}>
            <AlertTriangle size={20} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', marginBottom: '0.25rem', color: '#ffffff' }}>API Request Failed</strong>
              {error}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
            style={{ padding: '0.85rem 2rem', fontSize: '1rem', minWidth: '220px' }}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                Analyzing Architecture...
              </>
            ) : (
              <>
                <Send size={18} />
                Run Deployment Analysis
              </>
            )}
          </button>
        </form>

        {/* CSS Keyframes for Spinner */}
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};
