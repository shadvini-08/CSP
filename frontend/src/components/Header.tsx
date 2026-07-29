import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Cpu, Layers, FileCheck, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="glass-nav">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.5rem' }}>
        {/* Brand Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
            padding: '0.5rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)'
          }}>
            <Compass size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              CloudCompass <span className="gradient-text">AI</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#9ca3af', fontWeight: 500 }}>
              Deterministic Cloud Solution Architect
            </div>
          </div>
        </NavLink>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              color: isActive ? '#60a5fa' : '#9ca3af',
              background: isActive ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(59, 130, 246, 0.25)' : '1px solid transparent'
            })}
          >
            <Compass size={16} />
            Home
          </NavLink>

          <NavLink
            to="/new-deployment"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              color: isActive ? '#60a5fa' : '#9ca3af',
              background: isActive ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(59, 130, 246, 0.25)' : '1px solid transparent'
            })}
          >
            <Cpu size={16} />
            New Deployment
          </NavLink>

          <NavLink
            to="/review-existing"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              color: isActive ? '#60a5fa' : '#9ca3af',
              background: isActive ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(59, 130, 246, 0.25)' : '1px solid transparent'
            })}
          >
            <FileCheck size={16} />
            Review Existing
          </NavLink>

          <NavLink
            to="/recommendation"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: 500,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              color: isActive ? '#60a5fa' : '#9ca3af',
              background: isActive ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
              border: isActive ? '1px solid rgba(59, 130, 246, 0.25)' : '1px solid transparent'
            })}
          >
            <Layers size={16} />
            Recommendation
          </NavLink>
        </nav>

        {/* Engine Status Pill */}
        <div className="badge badge-emerald" style={{ gap: '0.4rem', textTransform: 'none' }}>
          <Sparkles size={13} />
          Deterministic Engine v1.0
        </div>
      </div>
    </header>
  );
};
