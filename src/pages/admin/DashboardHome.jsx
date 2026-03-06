// src/pages/admin/DashboardHome.jsx
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useAppointments } from '../../hooks/useFirestore'
import { usePatients } from '../../hooks/useFirestore'
import { BRANCHES, APPOINTMENT_STATUS } from '../../data/branches'

export default function DashboardHome() {
  const { userProfile } = useAuth()
  const branch = BRANCHES[userProfile?.branch] || BRANCHES.kathmandu
  const { appointments, loading: apptLoading } = useAppointments(branch.id)
  const { patients, loading: patLoading } = usePatients(branch.id)

  const today = new Date().toISOString().split('T')[0]

  const stats = useMemo(() => ({
    todayAppts: appointments.filter(a => a.date === today).length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    total: appointments.length,
    totalPatients: patients.length,
  }), [appointments, patients, today])

  const todayAppts = appointments.filter(a => a.date === today).slice(0, 6)
  const recentAppts = appointments.slice(0, 8)

  const now = new Date()
  const greeting = now.getHours() < 12 ? 'Good Morning' : now.getHours() < 17 ? 'Good Afternoon' : 'Good Evening'

  return (
    <div style={{ padding: 32 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 28, color: '#0a1628' }}>
          {greeting}, {userProfile?.name || 'Staff'} 👋
        </h1>
        <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>
          {branch.emoji} {branch.name} Branch · {now.toLocaleDateString('en-NP', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { label: "Today's Appointments", value: apptLoading ? '...' : stats.todayAppts, icon: '📅', color: branch.color },
          { label: 'Pending Confirmation', value: apptLoading ? '...' : stats.pending, icon: '⏳', color: '#d97706' },
          { label: 'Confirmed Today', value: apptLoading ? '...' : stats.confirmed, icon: '✅', color: '#16a34a' },
          { label: 'Total Appointments', value: apptLoading ? '...' : stats.total, icon: '📋', color: '#7c3aed' },
          { label: 'Total Patients', value: patLoading ? '...' : stats.totalPatients, icon: '👥', color: '#0e7490' },
        ].map((s, i) => (
          <div key={i} style={{ background: 'white', borderRadius: 16, padding: '20px 18px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)', borderTop: `3px solid ${s.color}` }}>
            <div style={{ fontSize: 26, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 32, fontFamily: 'Playfair Display,serif', color: '#0a1628', fontWeight: 700 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Today's schedule */}
        <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628' }}>Today's Schedule</h3>
            <Link to="/admin/appointments" style={{ fontSize: 13, color: branch.color, textDecoration: 'none' }}>View All →</Link>
          </div>
          {apptLoading ? <LoadingState /> : todayAppts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#94a3b8', fontSize: 14 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>📅</div>
              No appointments today
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {todayAppts.map(a => (
                <AppointmentRow key={a.id} appt={a} branchColor={branch.color} />
              ))}
            </div>
          )}
        </div>

        {/* Recent appointments */}
        <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628' }}>Recent Bookings</h3>
            <Link to="/admin/appointments" style={{ fontSize: 13, color: branch.color, textDecoration: 'none' }}>View All →</Link>
          </div>
          {apptLoading ? <LoadingState /> : recentAppts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#94a3b8', fontSize: 14 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>📋</div>
              No appointments yet
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentAppts.map(a => (
                <AppointmentRow key={a.id} appt={a} branchColor={branch.color} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', marginTop: 20 }}>
        <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628', marginBottom: 16 }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {[
            { icon: '💬', label: 'WhatsApp Patients', href: `https://wa.me/${branch.waNumber}`, color: '#25D366' },
            { icon: '📞', label: 'Call Branch', href: `tel:${branch.mobile}`, color: '#1a56db' },
            { icon: '✉️', label: 'Send Email', href: `mailto:${branch.email}`, color: '#d97706' },
            { icon: '📅', label: 'View All Appointments', href: '/admin/appointments', color: branch.color },
          ].map((qa, i) => (
            <a key={i} href={qa.href} target={qa.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
               style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderRadius: 12, background: '#f8fafc', border: '1.5px solid #e2e8f0', textDecoration: 'none', transition: 'all .2s', color: '#0a1628', fontSize: 14, fontWeight: 500 }}>
              <span style={{ fontSize: 22 }}>{qa.icon}</span> {qa.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

function AppointmentRow({ appt, branchColor }) {
  const st = APPOINTMENT_STATUS[appt.status] || APPOINTMENT_STATUS.pending
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, background: '#f8fafc', border: '1px solid #f1f5f9' }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: st.color, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: '#0a1628', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{appt.name}</div>
        <div style={{ fontSize: 12, color: '#64748b' }}>{appt.serviceName} · {appt.time}</div>
      </div>
      <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: st.bg, color: st.color, flexShrink: 0 }}>{st.label}</span>
    </div>
  )
}

function LoadingState() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0' }}>
      <div className="spinner" />
    </div>
  )
}
