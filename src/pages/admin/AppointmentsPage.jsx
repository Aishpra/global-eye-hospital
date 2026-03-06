// src/pages/admin/AppointmentsPage.jsx
import { useState, useMemo } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useAppointments, updateAppointmentStatus, deleteAppointment } from '../../hooks/useFirestore'
import { BRANCHES, SERVICES, APPOINTMENT_STATUS } from '../../data/branches'

export default function AppointmentsPage() {
  const { userProfile } = useAuth()
  const branch = BRANCHES[userProfile?.branch] || BRANCHES.kathmandu
  const { appointments, loading } = useAppointments(branch.id)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('')
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = useMemo(() => {
    return appointments.filter(a => {
      const matchSearch = !search || a.name?.toLowerCase().includes(search.toLowerCase()) || a.phone?.includes(search)
      const matchStatus = statusFilter === 'all' || a.status === statusFilter
      const matchDate = !dateFilter || a.date === dateFilter
      return matchSearch && matchStatus && matchDate
    })
  }, [appointments, search, statusFilter, dateFilter])

  const handleStatusChange = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status)
      showToast(`Status updated to ${status}`)
      setSelected(null)
    } catch { showToast('Failed to update', 'error') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this appointment?')) return
    try {
      await deleteAppointment(id)
      showToast('Appointment deleted')
      setSelected(null)
    } catch { showToast('Failed to delete', 'error') }
  }

  const sendWhatsApp = (appt) => {
    const msg = encodeURIComponent(`Hello ${appt.name}, this is Global Eye Hospital (${branch.name}). Your appointment for ${appt.serviceName} on ${appt.date} at ${appt.time} has been confirmed. Please call ${branch.mobile} if you have any questions. Thank you!`)
    window.open(`https://wa.me/${appt.phone?.replace(/\D/g, '')}?text=${msg}`, '_blank')
  }

  return (
    <div style={{ padding: 32 }}>
      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 28, color: '#0a1628' }}>Appointments</h1>
          <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>{branch.emoji} {branch.name} · {filtered.length} of {appointments.length} appointments</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: 'white', borderRadius: 14, padding: '16px 20px', marginBottom: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          placeholder="🔍 Search by name or phone..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14, flex: '1 1 200px', minWidth: 0, outline: 'none', fontFamily: 'DM Sans,sans-serif' }}
        />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={selectStyle}>
          <option value="all">All Statuses</option>
          {Object.entries(APPOINTMENT_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)} style={selectStyle} />
        {(search || statusFilter !== 'all' || dateFilter) && (
          <button onClick={() => { setSearch(''); setStatusFilter('all'); setDateFilter('') }} style={{ padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', background: 'white', cursor: 'pointer', fontSize: 13, color: '#64748b' }}>✕ Clear</button>
        )}
      </div>

      {/* Status tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {[['all', 'All', appointments.length], ...Object.entries(APPOINTMENT_STATUS).map(([k, v]) => [k, v.label, appointments.filter(a => a.status === k).length])].map(([key, label, count]) => (
          <button
            key={key}
            onClick={() => setStatusFilter(key)}
            style={{
              padding: '8px 16px', borderRadius: 20, border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 600, transition: 'all .2s', fontFamily: 'DM Sans,sans-serif',
              background: statusFilter === key ? branch.color : 'white',
              color: statusFilter === key ? 'white' : '#64748b',
              boxShadow: statusFilter === key ? `0 4px 12px ${branch.color}44` : '0 2px 8px rgba(0,0,0,0.06)'
            }}
          >
            {label} <span style={{ opacity: 0.8 }}>({count})</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: 'white', borderRadius: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner" /></div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
            <div style={{ fontSize: 16 }}>No appointments found</div>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Patient', 'Service', 'Date & Time', 'Phone', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#64748b', fontFamily: 'DM Sans,sans-serif' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((appt, i) => {
                const st = APPOINTMENT_STATUS[appt.status] || APPOINTMENT_STATUS.pending
                return (
                  <tr key={appt.id} style={{ borderBottom: '1px solid #f1f5f9', background: selected?.id === appt.id ? '#f0f6ff' : i % 2 === 0 ? 'white' : '#fafafa', cursor: 'pointer' }} onClick={() => setSelected(selected?.id === appt.id ? null : appt)}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: '#0a1628' }}>{appt.name}</div>
                      {appt.age && <div style={{ fontSize: 12, color: '#94a3b8' }}>Age: {appt.age}</div>}
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 14, color: '#0a1628' }}>{appt.serviceName}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#0a1628' }}>{appt.date}</div>
                      <div style={{ fontSize: 12, color: '#64748b' }}>{appt.time}</div>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: 14, color: '#0a1628' }}>{appt.phone}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 700, background: st.bg, color: st.color }}>{st.label}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button onClick={e => { e.stopPropagation(); sendWhatsApp(appt) }} style={actionBtn('#25D366')}>💬</button>
                        <a href={`tel:${appt.phone}`} onClick={e => e.stopPropagation()} style={{ ...actionBtn('#1a56db'), textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📞</button>
                        <button onClick={e => { e.stopPropagation(); handleDelete(appt.id) }} style={actionBtn('#dc2626')}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail panel */}
      {selected && (
        <div style={{ position: 'fixed', right: 0, top: 0, bottom: 0, width: 360, background: 'white', boxShadow: '-4px 0 30px rgba(0,0,0,0.12)', zIndex: 100, padding: 28, overflowY: 'auto', animation: 'slideIn .25s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 20, color: '#0a1628' }}>Appointment Details</h3>
            <button onClick={() => setSelected(null)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16, color: '#64748b' }}>✕</button>
          </div>

          <div style={{ display: 'flex', flex: 'column', gap: 16 }}>
            {[
              ['👤 Patient', selected.name], ['📞 Phone', selected.phone],
              ['✉️ Email', selected.email || 'N/A'], ['🎂 Age', selected.age || 'N/A'],
              ['🏥 Service', selected.serviceName], ['📅 Date', selected.date],
              ['🕐 Time', selected.time], ['📝 Notes', selected.notes || 'None'],
            ].map(([label, val]) => (
              <div key={label} style={{ paddingBottom: 12, borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 3 }}>{label}</div>
                <div style={{ fontSize: 14, color: '#0a1628', fontWeight: 500 }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#0a1628', marginBottom: 10 }}>Update Status:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Object.entries(APPOINTMENT_STATUS).map(([k, v]) => (
                <button
                  key={k}
                  onClick={() => handleStatusChange(selected.id, k)}
                  style={{ padding: '11px 14px', borderRadius: 10, border: `2px solid ${selected.status === k ? v.color : '#e2e8f0'}`, background: selected.status === k ? v.bg : 'white', color: selected.status === k ? v.color : '#64748b', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'DM Sans,sans-serif', textAlign: 'left', transition: 'all .15s' }}
                >
                  {selected.status === k ? '✓ ' : ''}{v.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
            <button onClick={() => sendWhatsApp(selected)} style={{ flex: 1, padding: '12px', borderRadius: 12, background: '#25D366', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: 'DM Sans,sans-serif' }}>💬 WhatsApp</button>
            <a href={`tel:${selected.phone}`} style={{ flex: 1, padding: '12px', borderRadius: 12, background: '#1a56db', color: 'white', border: 'none', fontWeight: 600, fontSize: 14, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📞 Call</a>
          </div>
          <button onClick={() => handleDelete(selected.id)} style={{ width: '100%', marginTop: 10, padding: '11px', borderRadius: 12, background: '#fee2e2', color: '#dc2626', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: 'DM Sans,sans-serif' }}>🗑️ Delete Appointment</button>
        </div>
      )}
    </div>
  )
}

const selectStyle = { padding: '10px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14, outline: 'none', fontFamily: 'DM Sans,sans-serif', background: 'white', cursor: 'pointer' }
const actionBtn = (color) => ({ width: 32, height: 32, borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, background: `${color}15`, transition: 'all .15s' })
