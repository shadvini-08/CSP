import React from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      <main style={{ flex: 1, padding: '2.5rem 0' }}>
        <div className="container">
          {children}
        </div>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '1.5rem 0', background: 'rgba(10, 13, 20, 0.5)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem', color: '#6b7280' }}>
          <div>CloudCompass AI &copy; 2026 — Deterministic Solution Architecture Platform</div>
          <div>AWS SAM &amp; React + Vite + TypeScript</div>
        </div>
      </footer>
    </div>
  );
};
