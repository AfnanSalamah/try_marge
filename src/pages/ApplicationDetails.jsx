import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { applications } from '../data/mockData';
import Icon from '../components/common/Icon';

const statusStyles = {
  'Applied': { bg: '#F1F5F9', color: '#475569' },
  'Resume Reviewed': { bg: '#FFFBEB', color: '#D97706' },
  'Shortlisted': { bg: '#F5F3FF', color: '#7C3AED' },
  'Interview Scheduled': { bg: '#F0F9FF', color: '#0284C7' },
  'Interviewed': { bg: '#EFF6FF', color: '#2563EB' },
  'Hired': { bg: '#D1FAE5', color: '#065F46' },
  'Rejected': { bg: '#FEF2F2', color: '#DC2626' },
  'Withdrawn': { bg: '#F1F5F9', color: '#64748B' },
};

// Trigger a client-side file download from a string (no backend needed).
function downloadFile(filename, content, mime = 'text/plain') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const app = applications.find(a => a.id === id) || applications[0];
  const cleanLocation = app.location.replace(', Saudi Arabia', '');

  const [status, setStatus] = useState(app.status);
  const [reminderSet, setReminderSet] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const ss = statusStyles[status] || { bg: '#F1F5F9', color: '#475569' };

  const addToCalendar = () => {
    if (!app.interview) return;
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TalentFlow//EN', 'BEGIN:VEVENT',
      `SUMMARY:Interview — ${app.jobTitle} at ${app.company}`,
      `LOCATION:${app.interview.location}`,
      `DESCRIPTION:${app.interview.type} for ${app.jobTitle} at ${app.company}.`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    downloadFile(`interview-${app.company}.ics`, ics, 'text/calendar');
  };

  const viewLocation = () => {
    if (!app.interview) return;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(app.interview.location)}`, '_blank', 'noopener');
  };

  const messageRecruiter = () => {
    const subject = encodeURIComponent(`Re: ${app.jobTitle} application`);
    const body = encodeURIComponent(`Dear ${app.recruiter.name},\n\n`);
    window.location.href = `mailto:${app.recruiter.email}?subject=${subject}&body=${body}`;
  };

  const downloadApplication = () => {
    const summary =
`TalentFlow — Application Summary
================================
Position:   ${app.jobTitle}
Company:    ${app.company}
Location:   ${cleanLocation}
Applied:    ${app.appliedDate}
Status:     ${status}
Recruiter:  ${app.recruiter.name} (${app.recruiter.email})

Timeline:
${app.timeline.map(t => `- ${t.status}${t.date ? ` (${t.date})` : ''}`).join('\n')}
`;
    downloadFile(`application-${app.company}.txt`, summary);
  };

  const withdraw = () => { setStatus('Withdrawn'); setShowWithdraw(false); };

  return (
    <AppLayout>
      <div className="page-wrapper">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }} onClick={() => navigate('/applications')}><Icon name="chevronLeft" size={16} /> Applications</button>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{app.jobTitle} · {app.company}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'start' }} className="details-grid">
          {/* Main */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Header */}
            <div className="card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
                <div style={{ width: 60, height: 60, borderRadius: 14, background: `linear-gradient(135deg, hsl(${app.company.charCodeAt(0) * 5 % 360}, 55%, 50%), hsl(${app.company.charCodeAt(0) * 7 % 360}, 60%, 42%))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 24, flexShrink: 0 }}>
                  {app.company[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}>
                    <h1 style={{ fontSize: 22, fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>{app.jobTitle}</h1>
                    <span style={{ padding: '4px 12px', borderRadius: 99, fontSize: 13, fontWeight: 700, background: ss.bg, color: ss.color }}>{status}</span>
                  </div>
                  <div style={{ fontSize: 15, color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 8 }}>{app.company} · {cleanLocation}</div>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13, color: 'var(--text-muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="calendar" size={14} /> Applied {app.appliedDate}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="briefcase" size={14} /> {app.type}</span>
                  </div>
                </div>
              </div>

              {/* Status progress bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  {['Applied', 'Reviewed', 'Shortlisted', 'Interview', 'Decision'].map((s, i) => {
                    const idx = app.timeline.findIndex(t => t.current);
                    const active = idx >= i;
                    return (
                      <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, position: 'relative' }}>
                        {i > 0 && (
                          <div style={{ position: 'absolute', left: '-50%', top: 14, width: '100%', height: 2, background: active ? 'var(--primary)' : 'var(--border)', transition: 'background 0.3s' }} />
                        )}
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: active ? 'var(--primary)' : 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, transition: 'all 0.3s', color: active ? '#fff' : 'var(--text-muted)' }}>
                          {active ? <Icon name="check" size={14} /> : <span style={{ fontSize: 12, fontWeight: 700 }}>{i + 1}</span>}
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: active ? 'var(--primary)' : 'var(--text-muted)', marginTop: 6, textAlign: 'center' }}>{s}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interview info */}
            {app.interview && (
              <div className="card" style={{ padding: 24, background: 'linear-gradient(135deg, #F0F9FF, #E0F2FE)', border: '1px solid #BAE6FD' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, color: 'var(--info)' }}>
                      <Icon name="calendar" size={18} />
                      <h3 style={{ fontWeight: 800, fontSize: 16 }}>Interview Scheduled</h3>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      {[
                        { label: 'Date', value: app.interview.date, icon: 'calendar' },
                        { label: 'Time', value: app.interview.time, icon: 'clock' },
                        { label: 'Format', value: app.interview.type, icon: 'building' },
                        { label: 'Location', value: app.interview.location, icon: 'location' },
                      ].map(item => (
                        <div key={item.label}>
                          <div style={{ fontSize: 11, color: 'var(--info)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3, display: 'flex', alignItems: 'center', gap: 5 }}><Icon name={item.icon} size={12} /> {item.label}</div>
                          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{item.value}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: 16 }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>Interviewers:</div>
                      {app.interview.interviewers.map((iv, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                          <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#fff', fontWeight: 700 }}>
                            {iv[0]}
                          </div>
                          <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{iv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <button className="btn btn-primary btn-sm" onClick={addToCalendar}><Icon name="calendarPlus" size={15} /> Add to Calendar</button>
                    <button className="btn btn-outline btn-sm" onClick={viewLocation}><Icon name="location" size={15} /> View Location</button>
                  </div>
                </div>
                {app.notes && (
                  <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(255,255,255,0.6)', borderRadius: 8, border: '1px solid #BAE6FD' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--info)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}><Icon name="file" size={13} /> Preparation Notes</div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{app.notes}</div>
                  </div>
                )}
              </div>
            )}

            {/* Timeline */}
            <div className="card" style={{ padding: 28 }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 24 }}>Application Timeline</h3>
              <div className="timeline">
                {app.timeline.map((item, i) => (
                  <div key={i} className="timeline-item" style={{ position: 'relative', paddingBottom: i < app.timeline.length - 1 ? 24 : 0 }}>
                    {i < app.timeline.length - 1 && (
                      <div style={{ position: 'absolute', left: 15, top: 32, bottom: 0, width: 2, background: item.done ? 'var(--primary)' : 'var(--border)', transition: 'background 0.3s' }} />
                    )}
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%', flexShrink: 0, zIndex: 1,
                      background: item.current ? 'var(--primary)' : item.done ? 'var(--success)' : 'var(--surface)',
                      border: `2px solid ${item.current ? 'var(--primary)' : item.done ? 'var(--success)' : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: (item.done || item.current) ? '#fff' : 'var(--text-muted)',
                    }}>
                      {item.done ? <Icon name="check" size={15} /> : <span style={{ fontSize: 13, fontWeight: 700 }}>{i + 1}</span>}
                    </div>
                    <div style={{ flex: 1, paddingTop: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 700, fontSize: 14, color: item.current ? 'var(--primary)' : item.done ? 'var(--text-primary)' : 'var(--text-muted)' }}>{item.status}</span>
                        {item.current && <span style={{ padding: '2px 8px', borderRadius: 99, fontSize: 11, fontWeight: 700, background: 'var(--primary-light)', color: 'var(--primary)' }}>Current</span>}
                      </div>
                      {item.date && (
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.date} at {item.time}</div>
                      )}
                      {item.description && (
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.6 }}>{item.description}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 80 }}>
            {/* Recruiter */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Your Recruiter</h3>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #4F46E5, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 15 }}>
                  {app.recruiter.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{app.recruiter.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{app.recruiter.title}</div>
                </div>
              </div>
              <button className="btn btn-outline btn-sm" style={{ width: '100%' }} onClick={messageRecruiter}>
                <Icon name="message" size={15} /> Send Message
              </button>
            </div>

            {/* Quick info */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Application Summary</h3>
              {[
                { label: 'Position', value: app.jobTitle },
                { label: 'Company', value: app.company },
                { label: 'Location', value: cleanLocation },
                { label: 'Applied', value: app.appliedDate },
                { label: 'Status', value: status },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{item.label}</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 600, textAlign: 'right', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.value}</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }} onClick={() => navigate(`/jobs/${app.jobId}`)}><Icon name="eye" size={15} /> View Job Listing</button>
                <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }} onClick={downloadApplication}><Icon name="download" size={15} /> Download Application</button>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', color: reminderSet ? 'var(--success)' : undefined }}
                  onClick={() => setReminderSet(true)}
                  disabled={reminderSet}
                >
                  <Icon name={reminderSet ? 'checkCircle' : 'bell'} size={15} /> {reminderSet ? 'Reminder Set' : 'Set Reminder'}
                </button>
                {status !== 'Rejected' && status !== 'Withdrawn' && (
                  <button className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start', color: 'var(--error)', border: '1px solid var(--border)', marginTop: 4 }} onClick={() => setShowWithdraw(true)}><Icon name="close" size={15} /> Withdraw Application</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showWithdraw && (
        <div className="modal-overlay" onClick={() => setShowWithdraw(false)}>
          <div className="modal-box" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}><Icon name="alert" size={20} /> Withdraw Application</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowWithdraw(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Are you sure you want to withdraw your application for <strong>{app.jobTitle}</strong> at <strong>{app.company}</strong>? This will notify the recruiter and cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowWithdraw(false)}>Keep Application</button>
              <button className="btn" style={{ background: '#DC2626', color: '#fff' }} onClick={withdraw}>Withdraw</button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
