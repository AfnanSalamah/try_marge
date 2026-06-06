import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { notifications as initialNotifs } from '../data/mockData';
import Icon from '../components/common/Icon';

const notifMeta = {
  interview: { icon: 'calendar', bg: '#F0F9FF', color: '#0284C7' },
  status: { icon: 'chart', bg: '#F5F3FF', color: '#7C3AED' },
  recommendation: { icon: 'briefcase', bg: '#EEF2FF', color: '#4F46E5' },
  tip: { icon: 'lightbulb', bg: '#FFFBEB', color: '#D97706' },
  offer: { icon: 'gift', bg: '#ECFDF5', color: '#059669' },
};

const filters = ['All', 'Unread', 'Interviews', 'Status Updates', 'Recommendations'];

export default function Notifications() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState(initialNotifs);
  const [filter, setFilter] = useState('All');

  const unreadCount = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const markRead = (id) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  const deleteNotif = (id) => setNotifs(n => n.filter(x => x.id !== id));

  const filtered = notifs.filter(n => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !n.read;
    if (filter === 'Interviews') return n.type === 'interview';
    if (filter === 'Status Updates') return n.type === 'status';
    if (filter === 'Recommendations') return n.type === 'recommendation';
    return true;
  });

  return (
    <AppLayout title="Notifications" subtitle={`${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`}>
      <div className="page-wrapper" style={{ maxWidth: 800 }}>
        {/* Header actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '7px 16px', borderRadius: 99, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  border: `1.5px solid ${filter === f ? 'var(--primary)' : 'var(--border)'}`,
                  background: filter === f ? 'var(--primary-light)' : '#fff',
                  color: filter === f ? 'var(--primary)' : 'var(--text-secondary)',
                  transition: 'all 0.15s',
                }}
              >{f}</button>
            ))}
          </div>
          {unreadCount > 0 && (
            <button className="btn btn-ghost btn-sm" style={{ color: 'var(--primary)', fontWeight: 600, gap: 5 }} onClick={markAllRead}>
              <Icon name="checkAll" size={15} /> Mark all as read
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <div className="empty-icon"><Icon name="bell" size={30} /></div>
              <div className="empty-title">No notifications</div>
              <div className="empty-desc">You're all caught up. New notifications will appear here.</div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {filtered.some(n => !n.read) && (
              <>
                <div style={{ padding: '8px 4px 10px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  New · {filtered.filter(n => !n.read).length}
                </div>
                {filtered.filter(n => !n.read).map(n => (
                  <NotifCard key={n.id} n={n} onRead={markRead} onDelete={deleteNotif} onClick={() => { markRead(n.id); navigate(n.link); }} />
                ))}
              </>
            )}

            {filtered.some(n => n.read) && (
              <>
                <div style={{ padding: '16px 4px 10px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Earlier
                </div>
                {filtered.filter(n => n.read).map(n => (
                  <NotifCard key={n.id} n={n} onRead={markRead} onDelete={deleteNotif} onClick={() => { navigate(n.link); }} />
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function NotifCard({ n, onRead, onDelete, onClick }) {
  const meta = notifMeta[n.type] || notifMeta.status;
  return (
    <div
      style={{
        display: 'flex', gap: 14, padding: '16px 20px', cursor: 'pointer', borderRadius: 12,
        background: n.read ? '#fff' : '#FAFBFF', border: '1px solid',
        borderColor: n.read ? 'var(--border)' : '#E0E7FF',
        marginBottom: 8, transition: 'all 0.15s', position: 'relative',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = n.read ? 'var(--border)' : '#E0E7FF'}
      onClick={onClick}
    >
      {!n.read && (
        <div style={{ position: 'absolute', top: 16, left: 8, width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%' }} />
      )}
      <div style={{ width: 44, height: 44, borderRadius: 12, background: meta.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: meta.color }}>
        <Icon name={meta.icon} size={20} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: n.read ? 500 : 700, fontSize: 14, color: 'var(--text-primary)', marginBottom: 3 }}>{n.title}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 6 }}>{n.message}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{n.time}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
        {!n.read && (
          <button
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: 6, borderRadius: 6, cursor: 'pointer', background: '#fff' }}
            onClick={e => { e.stopPropagation(); onRead(n.id); }}
            title="Mark as read"
          ><Icon name="check" size={14} /></button>
        )}
        <button
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', border: '1px solid var(--border)', padding: 6, borderRadius: 6, cursor: 'pointer', background: '#fff' }}
          onClick={e => { e.stopPropagation(); onDelete(n.id); }}
          title="Dismiss"
        ><Icon name="close" size={14} /></button>
      </div>
    </div>
  );
}
