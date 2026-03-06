// src/components/AppointmentModal.jsx
import { useState } from 'react'
import { BRANCHES, SERVICES } from '../data/branches'
import { addAppointment } from '../hooks/useFirestore'

export default function AppointmentModal({ onClose }) {
  const [step, setStep] = useState(1) // 1=form, 2=success
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '', phone: '', email: '', age: '',
    branch: 'kathmandu', service: 'general',
    date: new Date().toISOString().split('T')[0],
    time: '11:00', notes: ''
  })

  const branchList = Object.values(BRANCHES)
  const selectedBranch = BRANCHES[form.branch]

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) { setError('Name and phone are required.'); return }
    setSaving(true); setError('')
    try {
      await addAppointment({
        ...form,
        serviceName: SERVICES.find(s => s.id === form.service)?.name || form.service,
        branchName: BRANCHES[form.branch]?.name || form.branch,
      })
      setStep(2)
    } catch (err) {
      setError('Could not save appointment. Please try WhatsApp or call instead.')
    }
    setSaving(false)
  }

  const sendWhatsApp = () => {
    const b = selectedBranch
    const svc = SERVICES.find(s => s.id === form.service)?.name || form.service
    const msg = encodeURIComponent(`Hello Global Eye Hospital (${b.name} Branch),\n\nNew Appointment Request:\n\n👤 Name: ${form.name}\n📞 Phone: ${form.phone}\n🏥 Service: ${svc}\n📅 Date: ${form.date} at ${form.time}\n📝 Notes: ${form.notes || 'None'}\n\nPlease confirm. Thank you!`)
    window.open(`https://wa.me/${b.waNumber}?text=${msg}`, '_blank')
  }

  return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={box}>
        <button onClick={onClose} style={closeBtn}>✕</button>

        {step === 1 ? (
          <>
            <div style={modalHeader}>
              <div style={modalIcon}>👁️</div>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 24, color: '#0a1628' }}>Book Appointment</h2>
              <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Fill in your details — we'll confirm shortly</p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Branch selector */}
              <div style={fieldGroup}>
                <label style={label}>Select Branch</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                  {branchList.map(b => (
                    <button
                      key={b.id} type="button"
                      onClick={() => set('branch', b.id)}
                      style={{
                        ...branchBtn,
                        borderColor: form.branch === b.id ? b.color : '#e2e8f0',
                        background: form.branch === b.id ? b.colorLight : 'white',
                        color: form.branch === b.id ? b.color : '#64748b',
                      }}
                    >
                      <span style={{ fontSize: 20 }}>{b.emoji}</span>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{b.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={fieldGroup}>
                  <label style={label}>Full Name *</label>
                  <input required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ram Sharma" style={input} />
                </div>
                <div style={fieldGroup}>
                  <label style={label}>Phone *</label>
                  <input required value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+977 98XXXXXXXX" style={input} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={fieldGroup}>
                  <label style={label}>Email</label>
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" style={input} />
                </div>
                <div style={fieldGroup}>
                  <label style={label}>Age</label>
                  <input type="number" value={form.age} onChange={e => set('age', e.target.value)} placeholder="35" style={input} />
                </div>
              </div>

              <div style={fieldGroup}>
                <label style={label}>Service Required</label>
                <select value={form.service} onChange={e => set('service', e.target.value)} style={input}>
                  {SERVICES.map(sv => <option key={sv.id} value={sv.id}>{sv.icon} {sv.name}</option>)}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={fieldGroup}>
                  <label style={label}>Preferred Date</label>
                  <input type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={e => set('date', e.target.value)} style={input} />
                </div>
                <div style={fieldGroup}>
                  <label style={label}>Preferred Time</label>
                  <select value={form.time} onChange={e => set('time', e.target.value)} style={input}>
                    {['8:00','9:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={fieldGroup}>
                <label style={label}>Symptoms / Notes</label>
                <textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Describe your concern..." rows={3} style={{ ...input, resize: 'vertical' }} />
              </div>

              {error && <div style={{ color: '#dc2626', fontSize: 13, marginBottom: 12, padding: '10px', background: '#fee2e2', borderRadius: 8 }}>{error}</div>}

              <button type="submit" disabled={saving} style={{ ...submitBtn, opacity: saving ? 0.7 : 1 }}>
                {saving ? '⏳ Saving...' : '✅ Confirm Appointment'}
              </button>
            </form>

            <div style={{ textAlign: 'center', margin: '16px 0 8px', fontSize: 13, color: '#64748b' }}>— or book instantly via —</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={sendWhatsApp} style={{ ...quickBtn, background: '#25D366', color: 'white', flex: 1 }}>💬 WhatsApp</button>
              <a href={`tel:${selectedBranch.mobile}`} style={{ ...quickBtn, background: '#1a56db', color: 'white', flex: 1, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📞 Call</a>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 24, color: '#0a1628', marginBottom: 8 }}>Appointment Booked!</h2>
            <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.6, marginBottom: 24 }}>
              Thank you, <strong>{form.name}</strong>! Your appointment at our <strong>{BRANCHES[form.branch]?.name}</strong> branch has been received.<br/>
              We'll confirm via WhatsApp or call within 2 hours.
            </p>
            <div style={{ background: '#f0f6ff', borderRadius: 12, padding: 16, textAlign: 'left', marginBottom: 20, fontSize: 14 }}>
              <div>📍 <strong>Branch:</strong> {BRANCHES[form.branch]?.name}</div>
              <div>📅 <strong>Date:</strong> {form.date} at {form.time}</div>
              <div>🏥 <strong>Service:</strong> {SERVICES.find(s => s.id === form.service)?.name}</div>
              <div>📞 <strong>Phone:</strong> {form.phone}</div>
            </div>
            <button onClick={sendWhatsApp} style={{ ...submitBtn, background: '#25D366', marginBottom: 10 }}>
              💬 Also Send via WhatsApp
            </button>
            <button onClick={onClose} style={{ ...quickBtn, background: '#f1f5f9', color: '#0a1628', width: '100%' }}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const overlay = { position: 'fixed', inset: 0, background: 'rgba(10,22,40,0.85)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)', padding: 16 }
const box = { background: 'white', borderRadius: 24, padding: 36, width: '100%', maxWidth: 560, maxHeight: '92vh', overflowY: 'auto', position: 'relative', animation: 'fadeInUp .3s ease' }
const closeBtn = { position: 'absolute', top: 14, right: 14, background: '#f1f5f9', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#64748b' }
const modalHeader = { textAlign: 'center', marginBottom: 24 }
const modalIcon = { width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#1a56db,#0e7490)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, margin: '0 auto 12px' }
const fieldGroup = { marginBottom: 14 }
const label = { display: 'block', fontSize: 13, fontWeight: 600, color: '#0a1628', marginBottom: 6 }
const input = { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: 14, outline: 'none', fontFamily: 'DM Sans,sans-serif' }
const branchBtn = { padding: '10px 6px', borderRadius: 10, border: '2px solid', background: 'white', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transition: 'all .2s' }
const submitBtn = { width: '100%', padding: '14px', borderRadius: 30, background: 'linear-gradient(135deg,#1a56db,#0e7490)', color: 'white', border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 600, marginTop: 4 }
const quickBtn = { padding: '11px 16px', borderRadius: 12, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'DM Sans,sans-serif' }
