import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../common/Icon';

export default function Header({ onMenuToggle, title, subtitle }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'MA';

  return (
    <header style={{
      height: 'var(--header-height)',
      background: '#fff',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 32px',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <button
          className="btn btn-ghost btn-icon mobile-menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        ><Icon name="menu" size={20} /></button>
        <div>
          {title && <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{title}</h1>}
          {subtitle && <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>{subtitle}</p>}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          className="btn btn-ghost btn-icon"
          onClick={() => navigate('/notifications')}
          style={{ position: 'relative', color: 'var(--text-secondary)' }}
          title="Notifications"
        >
          <Icon name="bell" size={19} />
          <span style={{
            position: 'absolute', top: 7, right: 7,
            width: 8, height: 8, background: 'var(--accent)',
            borderRadius: '50%', border: '2px solid white',
          }} />
        </button>

        <button
          onClick={() => navigate('/profile')}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '6px 10px 6px 6px', borderRadius: 10,
            border: '1.5px solid var(--border)', background: 'white',
            cursor: 'pointer', transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <div className="avatar avatar-sm">{initials}</div>
          <div style={{ textAlign: 'left', lineHeight: 1.3 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name?.split(' ')[0]}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Candidate</div>
          </div>
        </button>
      </div>
    </header>
  );
}
