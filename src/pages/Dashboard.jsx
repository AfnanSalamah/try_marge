import React from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { useAuth } from '../context/AuthContext';
import { applications, notifications, jobs } from '../data/mockData';
import Icon from '../components/common/Icon';

const statusColors = {
  'Applied': { bg: '#F1F5F9', color: '#475569' },
  'Resume Reviewed': { bg: '#FFFBEB', color: '#D97706' },
  'Shortlisted': { bg: '#F5F3FF', color: '#7C3AED' },
  'Interview Scheduled': { bg: '#F0F9FF', color: '#0284C7' },
  'Hired': { bg: '#ECFDF5', color: '#059669' },
  'Rejected': { bg: '#FEF2F2', color: '#DC2626' },
};

function StatusBadge({ status }) {
  const c = statusColors[status] || { bg: '#F1F5F9', color: '#475569' };
  return (
    <span style={{ padding: '4px 10px', borderRadius: 99, fontSize: 12, fontWeight: 700, background: c.bg, color: c.color, whiteSpace: 'nowrap' }}>{status}</span>
  );
}

function CompanyLogo({ name, size = 36, radius = 9, fontSize = 14 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: radius,
      background: `linear-gradient(135deg, hsl(${name.charCodeAt(0) * 5 % 360}, 55%, 50%), hsl(${name.charCodeAt(0) * 7 % 360}, 60%, 42%))`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize, flexShrink: 0,
    }}>{name[0]}</div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const firstName = user?.name?.split(' ')[0] || 'there';

  const activeApps = applications.filter(a => !['Rejected', 'Hired'].includes(a.status)).length;
  const interviews = applications.filter(a => a.status === 'Interview Scheduled').length;

  const stats = [
    { label: 'Applications', value: applications.length, icon: 'clipboard', color: '#4F46E5', bg: '#EEF2FF', sub: `${activeApps} in progress` },
    { label: 'Interviews', value: interviews, icon: 'calendar', color: '#0284C7', bg: '#F0F9FF', sub: 'Scheduled' },
    { label: 'Shortlisted', value: applications.filter(a => a.status === 'Shortlisted').length, icon: 'star', color: '#7C3AED', bg: '#F5F3FF', sub: 'Awaiting next step' },
    { label: 'Profile Completion', value: `${user?.profileCompletion || 85}%`, icon: 'badge', color: '#059669', bg: '#ECFDF5', sub: 'Add experience' },
  ];

  const recentApps = applications.slice(0, 4);
  const recommendedJobs = jobs.slice(0, 3);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <AppLayout>
      <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Welcome Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #9333EA 100%)',
          borderRadius: 16, padding: '28px 32px', position: 'relative', overflow: 'hidden',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20,
        }}>
          <div style={{ position: 'absolute', top: -60, right: -60, width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
          <div style={{ position: 'absolute', bottom: -40, right: 120, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
          <div style={{ position: 'relative' }}>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: 500, marginBottom: 6 }}>{greeting}</p>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: '#fff', marginBottom: 8, letterSpacing: '-0.02em' }}>Welcome back, {firstName}</h1>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.78)', lineHeight: 1.6 }}>
              You have <strong style={{ color: '#fff' }}>{interviews} interview</strong> scheduled and <strong style={{ color: '#fff' }}>{activeApps} active applications</strong> in progress.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, position: 'relative', flexWrap: 'wrap' }}>
            <button className="btn btn-white btn-sm" onClick={() => navigate('/jobs')}>Browse Jobs</button>
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)' }} onClick={() => navigate('/applications')}>My Applications</button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {stats.map((s, i) => (
            <div key={i} className="card" style={{ padding: '22px 24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                <div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500, marginBottom: 6 }}>{s.label}</p>
                  <div style={{ fontSize: 32, fontWeight: 900, color: s.color, letterSpacing: '-0.02em', lineHeight: 1 }}>{s.value}</div>
                </div>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                  <Icon name={s.icon} size={20} />
                </div>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Main content grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }} className="dash-grid">
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {/* Recent Applications */}
            <div className="card">
              <div style={{ padding: '20px 24px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>Recent Applications</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{applications.length} total applications</p>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/applications')}>View All</button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Position</th>
                      <th>Company</th>
                      <th>Applied</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentApps.map(app => (
                      <tr key={app.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/applications/${app.id}`)}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{app.jobTitle}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{app.company}</td>
                        <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{app.appliedDate}</td>
                        <td><StatusBadge status={app.status} /></td>
                        <td style={{ color: 'var(--text-muted)' }}><Icon name="chevronRight" size={16} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recommended Jobs */}
            <div className="card">
              <div style={{ padding: '20px 24px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 16 }}>Recommended for You</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>Matched to your profile and location</p>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/jobs')}>Browse All</button>
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {recommendedJobs.map(job => {
                  const daysAgo = Math.floor((new Date('2026-06-03') - new Date(job.postedDate)) / 86400000);
                  return (
                    <div key={job.id} className="card-hover" style={{ padding: '16px', borderRadius: 10, cursor: 'pointer', border: '1px solid transparent' }} onClick={() => navigate(`/jobs/${job.id}`)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                        <div style={{ flex: 1, display: 'flex', gap: 12 }}>
                          <CompanyLogo name={job.company} />
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{job.title}</div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5, marginTop: 2 }}>
                              <span>{job.company}</span>
                              <span style={{ color: 'var(--border-hover)' }}>·</span>
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><Icon name="location" size={12} /> {job.location.replace(', Saudi Arabia', '')}</span>
                            </div>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                              <span style={{ padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: 'var(--surface-2)', color: 'var(--text-secondary)' }}>{job.type}</span>
                              <span style={{ padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: 'var(--surface-2)', color: 'var(--text-secondary)' }}>{job.remote}</span>
                              <span style={{ padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: 'var(--surface-2)', color: 'var(--text-secondary)' }}>{job.experience}</span>
                            </div>
                          </div>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}</div>
                          <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); navigate(`/jobs/${job.id}`); }}>View</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Profile completion */}
            <div className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Profile Completion</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div style={{ position: 'relative', width: 72, height: 72, flexShrink: 0 }}>
                  <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="36" cy="36" r="30" fill="none" stroke="var(--border)" strokeWidth="6" />
                    <circle cx="36" cy="36" r="30" fill="none" stroke="#4F46E5" strokeWidth="6"
                      strokeDasharray={`${2 * Math.PI * 30}`}
                      strokeDashoffset={`${2 * Math.PI * 30 * (1 - (user?.profileCompletion || 85) / 100)}`}
                      strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
                  </svg>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--primary)' }}>{user?.profileCompletion || 85}%</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                    {(user?.profileCompletion || 85) >= 80 ? 'Looking good' : 'Keep going'}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>A complete profile increases recruiter visibility</div>
                </div>
              </div>
              {[
                { label: 'Add work experience', done: false },
                { label: 'Add profile photo', done: false },
                { label: 'Skills added', done: true },
                { label: 'CV uploaded', done: true },
                { label: 'Education added', done: true },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: item.done ? 'var(--success-light)' : 'var(--surface-2)', border: `2px solid ${item.done ? 'var(--success)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--success)' }}>
                    {item.done && <Icon name="check" size={11} />}
                  </div>
                  <span style={{ fontSize: 13, color: item.done ? 'var(--text-muted)' : 'var(--text-primary)', fontWeight: item.done ? 400 : 500, textDecoration: item.done ? 'line-through' : 'none' }}>{item.label}</span>
                </div>
              ))}
              <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: 8 }} onClick={() => navigate('/profile')}>Complete Profile</button>
            </div>

            {/* Notifications */}
            <div className="card">
              <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontWeight: 700, fontSize: 15 }}>Notifications</h3>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/notifications')} style={{ fontSize: 12, color: 'var(--primary)' }}>View all</button>
              </div>
              <div style={{ padding: '8px 0' }}>
                {notifications.slice(0, 4).map(n => (
                  <div key={n.id} style={{ padding: '12px 20px', display: 'flex', gap: 12, cursor: 'pointer', background: n.read ? 'transparent' : '#FAFBFF', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                    onMouseLeave={e => e.currentTarget.style.background = n.read ? 'transparent' : '#FAFBFF'}
                    onClick={() => navigate(n.link)}
                  >
                    <div style={{ width: 34, height: 34, borderRadius: 10, background: n.read ? 'var(--surface-2)' : 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: n.read ? 'var(--text-muted)' : 'var(--primary)' }}>
                      <Icon name={n.type === 'interview' ? 'calendar' : n.type === 'status' ? 'chart' : n.type === 'recommendation' ? 'briefcase' : 'lightbulb'} size={16} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{n.time}</div>
                    </div>
                    {!n.read && <div style={{ width: 8, height: 8, background: 'var(--accent)', borderRadius: '50%', flexShrink: 0, marginTop: 4 }} />}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { icon: 'search', label: 'Browse Jobs', path: '/jobs' },
                  { icon: 'sparkles', label: 'Career Assistant', path: '/ai-assistant' },
                  { icon: 'user', label: 'Update Profile', path: '/profile' },
                ].map(a => (
                  <button key={a.path} className="btn btn-ghost" style={{ justifyContent: 'flex-start', gap: 10, padding: '10px 12px', borderRadius: 10, width: '100%', border: '1px solid var(--border)' }} onClick={() => navigate(a.path)}>
                    <Icon name={a.icon} size={18} />
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{a.label}</span>
                    <span style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}><Icon name="chevronRight" size={16} /></span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
