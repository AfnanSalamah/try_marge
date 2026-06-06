import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import { jobs } from '../data/mockData';
import Icon from '../components/common/Icon';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === id) || jobs[0];
  const [saved, setSaved] = useState(job.saved);
  const [applying, setApplying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  const cleanLocation = job.location.replace(', Saudi Arabia', '');

  const handleApply = async () => {
    setApplying(true);
    await new Promise(r => setTimeout(r, 1200));
    navigate('/apply/success', { state: { job } });
  };

  const InfoRow = ({ icon, label, value }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>
      <span style={{ color: 'var(--text-muted)', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 6 }}><Icon name={icon} size={14} /> {label}</span>
      <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{value}</span>
    </div>
  );

  return (
    <AppLayout>
      <div className="page-wrapper">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px', gap: 4 }} onClick={() => navigate('/jobs')}><Icon name="chevronLeft" size={16} /> Jobs</button>
          <span>/</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{job.title}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'start' }} className="details-grid">
          {/* Main */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Header card */}
            <div className="card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', gap: 18, marginBottom: 20, flexWrap: 'wrap' }}>
                <div style={{ width: 68, height: 68, borderRadius: 16, background: `linear-gradient(135deg, hsl(${job.company.charCodeAt(0) * 5 % 360}, 55%, 50%), hsl(${job.company.charCodeAt(0) * 7 % 360}, 60%, 42%))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 28, flexShrink: 0 }}>
                  {job.company[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <h1 style={{ fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 4, letterSpacing: '-0.02em' }}>{job.title}</h1>
                  <div style={{ fontSize: 16, color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 12 }}>{job.company}</div>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 14, color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="location" size={15} /> {cleanLocation}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="briefcase" size={15} /> {job.type}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="building" size={15} /> {job.remote}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Icon name="trending" size={15} /> {job.experience}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
                {job.skills.map(s => (
                  <span key={s} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 13, background: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 600, border: '1px solid #C7D2FE' }}>{s}</span>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, background: 'var(--surface-2)', borderRadius: 12, padding: '16px 20px' }}>
                {[
                  { icon: 'company', label: 'Industry', value: job.industry },
                  { icon: 'users', label: 'Company Size', value: job.companySize },
                  { icon: 'calendar', label: 'Posted', value: job.postedDate },
                  { icon: 'timer', label: 'Deadline', value: job.deadline },
                ].map(item => (
                  <div key={item.label} style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6, color: 'var(--text-muted)' }}><Icon name={item.icon} size={18} /></div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginTop: 3 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="card" style={{ padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16, color: 'var(--text-primary)' }}>About this Role</h2>
              {job.description.split('\n\n').map((p, i) => (
                <p key={i} style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 14 }}>{p}</p>
              ))}
            </div>

            {/* Responsibilities */}
            <div className="card" style={{ padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Key Responsibilities</h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {job.responsibilities.map((r, i) => (
                  <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, color: 'var(--primary)' }}>
                      <Icon name="check" size={13} />
                    </div>
                    <span style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Qualifications */}
            <div className="card" style={{ padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Qualifications</h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {job.qualifications.map((q, i) => (
                  <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 9 }} />
                    <span style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="card" style={{ padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Benefits & Perks</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                {job.benefits.map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'var(--success-light)', borderRadius: 10, border: '1px solid #A7F3D0' }}>
                    <span style={{ color: 'var(--success)' }}><Icon name="checkCircle" size={16} /></span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="card" style={{ padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Languages Required</h2>
              <div style={{ display: 'flex', gap: 8 }}>
                {job.languages.map(l => (
                  <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', borderRadius: 8, fontSize: 14, fontWeight: 600, background: '#F0F9FF', color: 'var(--info)', border: '1px solid #BAE6FD' }}><Icon name="languages" size={15} /> {l}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar sticky */}
          <div style={{ position: 'sticky', top: 80, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                <InfoRow icon="location" label="Location" value={cleanLocation} />
                <InfoRow icon="building" label="Work Type" value={job.remote} />
                <InfoRow icon="briefcase" label="Employment" value={job.type} />
                <InfoRow icon="trending" label="Experience" value={job.experience} />
                <InfoRow icon="timer" label="Deadline" value={job.deadline} />
              </div>

              <button
                className="btn btn-gradient btn-lg"
                style={{ width: '100%', marginBottom: 10 }}
                onClick={() => setShowModal(true)}
                disabled={applying}
              >
                {applying ? 'Submitting...' : 'Apply Now'}
              </button>
              <button
                className={`btn btn-lg ${saved ? 'btn-secondary' : 'btn-outline'}`}
                style={{ width: '100%' }}
                onClick={() => setSaved(s => !s)}
              >
                <Icon name={saved ? 'bookmarkCheck' : 'bookmark'} size={16} /> {saved ? 'Saved' : 'Save Job'}
              </button>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>About {job.company}</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
                {job.company} is a leading organization in {job.industry} based in {cleanLocation}, with {job.companySize} employees. A respected employer within the Saudi market.
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ padding: '4px 10px', borderRadius: 6, fontSize: 12, background: 'var(--surface-2)', color: 'var(--text-secondary)', fontWeight: 500 }}>{job.companySize} employees</span>
                <span style={{ padding: '4px 10px', borderRadius: 6, fontSize: 12, background: 'var(--surface-2)', color: 'var(--text-secondary)', fontWeight: 500 }}>{job.industry}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ fontSize: 20, fontWeight: 800 }}>Apply for {job.title}</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowModal(false)}><Icon name="close" size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', gap: 12, padding: '12px 16px', background: 'var(--success-light)', borderRadius: 10, marginBottom: 20, border: '1px solid #A7F3D0' }}>
                <span style={{ color: 'var(--success)', flexShrink: 0 }}><Icon name="fileCheck" size={20} /></span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>Your CV is ready</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Mohammed_Alrashidi_CV.pdf will be sent with your application</div>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Cover Letter (Optional)</label>
                <textarea
                  className="form-input form-textarea"
                  placeholder={`Tell ${job.company} why you're a strong fit for this role...`}
                  value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                  style={{ minHeight: 140 }}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-gradient" onClick={handleApply} disabled={applying}>
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
