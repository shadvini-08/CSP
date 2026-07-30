import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { useLocation, useNavigate } from 'react-router-dom';
import { Layers, ArrowLeft, CheckCircle2, RefreshCw, Server, Code2 } from 'lucide-react';
import { analyzeArchitecture, type AnalyzeResponse } from '../services/api';

export const Recommendation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // State initialized from Router location state if passed from NewDeployment
  const initialResponse = (location.state as { response?: AnalyzeResponse } | null)?.response;
  const [response, setResponse] = useState<AnalyzeResponse | null>(initialResponse || null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleRefetch = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeArchitecture({ workloadType: 'direct_recommendation' });
      setResponse(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to refresh backend response.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        badgeText="Architectural Output & Reasoning"
        title="Solution"
        gradientTitle="Recommendation"
        description="Live backend status and deterministic architecture recommendation payload."
      >
        <button onClick={() => navigate('/new-deployment')} className="btn btn-outline">
          <ArrowLeft size={16} />
          New Request
        </button>
      </PageHeader>

      {/* Main Response Display Container */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Live Response Result Card */}
        <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #3b82f6 0%, #10b981 100%)'
          }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                background: 'rgba(16, 185, 129, 0.15)',
                padding: '0.65rem',
                borderRadius: '12px',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}>
                <CheckCircle2 size={24} color="#34d399" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff' }}>
                  Backend Execution Status
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
                  Endpoint: <code style={{ color: '#60a5fa' }}>POST /analyze</code>
                </p>
              </div>
            </div>

            <button
              onClick={handleRefetch}
              disabled={isLoading}
              className="btn btn-outline"
              style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            >
              <RefreshCw size={14} className={isLoading ? 'spin' : ''} style={isLoading ? { animation: 'spin 1s linear infinite' } : {}} />
              {isLoading ? 'Re-analyzing...' : 'Refresh API Response'}
            </button>
          </div>

          {/* Response Payload Content */}
          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#fca5a5',
              padding: '1rem',
              borderRadius: '10px',
              marginBottom: '1.5rem',
              fontSize: '0.9rem'
            }}>
              {error}
            </div>
          )}

          {response ? (
            <div style={{ background: 'rgba(10, 13, 20, 0.8)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                <Code2 size={16} /> Backend Response Message
              </div>
              
              <div style={{ fontSize: '1.2rem', fontWeight: 600, color: '#f3f4f6', lineHeight: 1.5, fontFamily: 'var(--font-sans)' }}>
                "{response.message}"
              </div>

              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: '#9ca3af' }}>
                <span>HTTP Status: <strong style={{ color: '#34d399' }}>200 OK</strong></span>
                <span>Response Format: <strong>JSON</strong></span>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#9ca3af' }}>
              <Server size={36} color="#6b7280" style={{ marginBottom: '0.75rem' }} />
              <p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>
                No payload received yet. Trigger analysis from New Deployment or click Refresh above.
              </p>
            </div>
          )}
        </div>

        {/* Informational Banner */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Layers size={24} color="#60a5fa" style={{ flexShrink: 0 }} />
          <div style={{ fontSize: '0.9rem', color: '#9ca3af', lineHeight: 1.5 }}>
            <strong style={{ color: '#ffffff' }}>Deterministic Engine Note:</strong> The backend foundation is live and returning its initialization payload. In subsequent hackathon days, this view will render full service graph diagrams, cost matrices, and IaC templates.
          </div>
        </div>
      </div>
    </div>
  );
};
