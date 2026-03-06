// src/pages/admin/PatientsPage.jsx
import { useState, useMemo } from 'react'
import { useAuth } from '../../context/AuthContext'
import { usePatients, addPatient, updatePatient } from '../../hooks/useFirestore'
import { BRANCHES } from '../../data/branches'

export default function PatientsPage() {
  const { userProfile } = useAuth()
  const branch = BRANCHES[userProfile?.branch] || BRANCHES.kathmandu
  const { patients, loading } = usePatients(branch.id)

  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', age: '', gender: 'male', address: '', condition: '', notes: '' })
  const [saving, setSaving] = useState(false)

  const showToast = (msg, type = 'success') => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000) }
  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const filtered = useMemo(() =>
    patients.filter(p => !search || p.name?.toLowerCase().includes(search.toLowerCase()) || p.phone?.includes(search) || p.email?.toLowerCase().includes(search.toLowerCase())),
    [patients, search]
  )

  const handleAddPatient = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) return
    setSaving(true)
    try {
      await addPatient({ ...form, branch: branch.id, branchName: branch.name })
      showToast('Patient added successfully')
      setForm({ name: '', phone: '', email: '', age: '', gender: 'male', address: '', condition: '', notes: '' })
      setShowAdd(false)
    } catch { showToast('Failed to add patient', 'error') }
    setSaving(false)
  }

  return (
    <div style={{ padding: 32 }}>
      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 28, color: '#0a1628' }}>Patients</h1>
          <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>{branch.emoji} {branch.name} · {filtered.length} patients</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ padding: '11px 22px', borderRadius: 25, background: `linear-gradient(135deg,${branch.color},${branch.color}cc)`, color: 'white', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'DM Sans,sans-serif', boxShadow: `0 4px 15px ${branch.color}44` }}>
          + Add Patient
        </button>
      </div>

      {/* Search */}
      <div style={{ background: 'white', borderRadius: 14, padding: '14px 18px', marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
        <input
          placeholder="🔍 Search patients by name, phone, or email..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14, outline: 'none', fontFamily: 'DM Sans,sans-serif', background: '#f8fafc' }}
        />
      </div>

      {/* Patient grid */}
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0', color: '#94a3b8' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>👥</div>
          <div style={{ fontSize: 18, marginBottom: 8 }}>No patients yet</div>
          <button onClick={() => setShowAdd(true)} style={{ padding: '11px 24px', borderRadius: 25, background: branch.color, color: 'white', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'DM Sans,sans-serif', marginTop: 8 }}>Add First Patient</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: 16 }}>
          {filtered.map(p => (
            <div key={p.id} onClick={() => setSelected(p)} style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', cursor: 'pointer', border: `2px solid ${selected?.id === p.id ? branch.color : 'transparent'}`, transition: 'all .2s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg,${branch.color},${branch.color}99)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 18, flexShrink: 0 }}>
                  {p.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: '#0a1628', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{p.gender} · Age {p.age || 'N/A'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 13, color: '#64748b' }}>📞 {p.phone}</div>
                {p.email && <div style={{ fontSize: 13, color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>✉️ {p.email}</div>}
                {p.condition && <div style={{ fontSize: 13, color: '#0a1628', background: '#f0f6ff', padding: '4px 10px', borderRadius: 8 }}>🏥 {p.condition}</div>}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <a href={`https://wa.me/${p.phone?.replace(/\D/g, '')}?text=Hello%20${encodeURIComponent(p.name)}%2C%20this%20is%20Global%20Eye%20Hospital.`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#e8fef1', color: '#15803d', textAlign: 'center', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>💬</a>
                <a href={`tel:${p.phone}`} onClick={e => e.stopPropagation()} style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#eff6ff', color: '#1a56db', textAlign: 'center', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>📞</a>
                {p.email && <a href={`mailto:${p.email}`} onClick={e => e.stopPropagation()} style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#fff7ed', color: '#d97706', textAlign: 'center', textDecoration: 'none', fontSize: 13, fontWeight: 600 }}>✉️</a>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Patient Modal */}
      {showAdd && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(10,22,40,0.8)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }} onClick={e => e.target === e.currentTarget && setShowAdd(false)}>
          <div style={{ background: 'white', borderRadius: 24, padding: 36, width: '100%', maxWidth: 500, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
            <button onClick={() => setShowAdd(false)} style={{ position: 'absolute', top: 14, right: 14, background: '#f1f5f9', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#64748b' }}>✕</button>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 22, color: '#0a1628', marginBottom: 20 }}>Add New Patient</h2>
            <form onSubmit={handleAddPatient} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div><label style={lbl}>Full Name *</label><input required value={form.name} onChange={e => setF('name', e.target.value)} placeholder="Ram Sharma" style={inp} /></div>
                <div><label style={lbl}>Phone *</label><input required value={form.phone} onChange={e => setF('phone', e.target.value)} placeholder="+977 98XXXXXXXX" style={inp} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div><label style={lbl}>Email</label><input type="email" value={form.email} onChange={e => setF('email', e.target.value)} placeholder="email@example.com" style={inp} /></div>
                <div><label style={lbl}>Age</label><input type="number" value={form.age} onChange={e => setF('age', e.target.value)} placeholder="35" style={inp} /></div>
              </div>
              <div><label style={lbl}>Gender</label>
                <select value={form.gender} onChange={e => setF('gender', e.target.value)} style={inp}>
                  <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                </select>
              </div>
              <div><label style={lbl}>Address</label><input value={form.address} onChange={e => setF('address', e.target.value)} placeholder="Kathmandu, Nepal" style={inp} /></div>
              <div><label style={lbl}>Eye Condition / Diagnosis</label><input value={form.condition} onChange={e => setF('condition', e.target.value)} placeholder="e.g. Cataract, Pterygium..." style={inp} /></div>
              <div><label style={lbl}>Notes</label><textarea rows={3} value={form.notes} onChange={e => setF('notes', e.target.value)} placeholder="Any relevant notes..." style={{ ...inp, resize: 'vertical' }} /></div>
              <button type="submit" disabled={saving} style={{ padding: '13px', borderRadius: 25, background: `linear-gradient(135deg,${branch.color},${branch.color}bb)`, color: 'white', border: 'none', cursor: 'pointer', fontSize: 15, fontWeight: 600, fontFamily: 'DM Sans,sans-serif', opacity: saving ? 0.7 : 1 }}>
                {saving ? '⏳ Saving...' : '✅ Add Patient'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Patient detail panel */}
      {selected && (
        <div style={{ position: 'fixed', right: 0, top: 0, bottom: 0, width: 340, background: 'white', boxShadow: '-4px 0 30px rgba(0,0,0,0.12)', zIndex: 100, padding: 28, overflowY: 'auto', animation: 'slideIn .25s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 20, color: '#0a1628' }}>Patient Profile</h3>
            <button onClick={() => setSelected(null)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#64748b' }}>✕</button>
          </div>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg,${branch.color},${branch.color}99)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 30, margin: '0 auto 12px' }}>{selected.name?.[0]}</div>
            <div style={{ fontWeight: 700, fontSize: 18, color: '#0a1628' }}>{selected.name}</div>
            <div style={{ fontSize: 13, color: '#64748b', marginTop: 3 }}>{selected.gender} · Age {selected.age || 'N/A'}</div>
          </div>
          {[['📞 Phone', selected.phone], ['✉️ Email', selected.email || 'N/A'], ['🏠 Address', selected.address || 'N/A'], ['🏥 Condition', selected.condition || 'N/A'], ['📝 Notes', selected.notes || 'None']].map(([label, val]) => (
            <div key={label} style={{ paddingBottom: 12, borderBottom: '1px solid #f1f5f9', marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 14, color: '#0a1628', fontWeight: 500 }}>{val}</div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <a href={`https://wa.me/${selected.phone?.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ flex: 1, padding: '12px', borderRadius: 12, background: '#25D366', color: 'white', border: 'none', fontWeight: 600, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>💬 WhatsApp</a>
            <a href={`tel:${selected.phone}`} style={{ flex: 1, padding: '12px', borderRadius: 12, background: '#1a56db', color: 'white', border: 'none', fontWeight: 600, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📞 Call</a>
          </div>
        </div>
      )}
    </div>
  )
}

const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: '#0a1628', marginBottom: 6 }
const inp = { width: '100%', padding: '11px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: 14, outline: 'none', fontFamily: 'DM Sans,sans-serif' }
