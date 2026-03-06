// src/pages/admin/AnalyticsPage.jsx
import { useMemo } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useAppointments, usePatients } from '../../hooks/useFirestore'
import { BRANCHES, SERVICES, APPOINTMENT_STATUS } from '../../data/branches'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts'

export default function AnalyticsPage() {
  const { userProfile } = useAuth()
  const branch = BRANCHES[userProfile?.branch] || BRANCHES.kathmandu
  const { appointments, loading: aLoading } = useAppointments(branch.id)
  const { patients, loading: pLoading } = usePatients(branch.id)

  const analytics = useMemo(() => {
    if (!appointments.length) return null
    const today = new Date()

    // By status
    const byStatus = Object.entries(APPOINTMENT_STATUS).map(([k, v]) => ({
      name: v.label, value: appointments.filter(a => a.status === k).length, color: v.color
    }))

    // By service
    const byService = SERVICES.map(sv => ({
      name: sv.name.split(' ').slice(0, 2).join(' '),
      count: appointments.filter(a => a.service === sv.id).length
    })).filter(s => s.count > 0).sort((a, b) => b.count - a.count).slice(0, 6)

    // Last 7 days
    const last7 = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today)
      d.setDate(d.getDate() - (6 - i))
      const dateStr = d.toISOString().split('T')[0]
      return {
        date: d.toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' }),
        appointments: appointments.filter(a => a.date === dateStr).length,
        patients: patients.filter(p => p.createdAt?.toDate?.().toISOString().split('T')[0] === dateStr).length,
      }
    })

    // By gender
    const genderData = [
      { name: 'Male', value: patients.filter(p => p.gender === 'male').length, color: '#1a56db' },
      { name: 'Female', value: patients.filter(p => p.gender === 'female').length, color: '#ec4899' },
      { name: 'Other', value: patients.filter(p => p.gender === 'other').length, color: '#8b5cf6' },
    ].filter(g => g.value > 0)

    const today2 = today.toISOString().split('T')[0]
    const thisMonth = today.toISOString().slice(0, 7)
    return {
      byStatus, byService, last7, genderData,
      totalAppts: appointments.length,
      todayAppts: appointments.filter(a => a.date === today2).length,
      monthAppts: appointments.filter(a => a.date?.startsWith(thisMonth)).length,
      completedRate: appointments.length ? Math.round(appointments.filter(a => a.status === 'completed').length / appointments.length * 100) : 0,
      totalPatients: patients.length,
    }
  }, [appointments, patients])

  if (aLoading || pLoading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><div className="spinner" /></div>

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 28, color: '#0a1628' }}>Analytics</h1>
        <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>{branch.emoji} {branch.name} Branch · Real-time data from Firebase</p>
      </div>

      {!analytics ? (
        <div style={{ textAlign: 'center', padding: '80px 0', color: '#94a3b8' }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>📊</div>
          <div style={{ fontSize: 16 }}>No data yet. Add some appointments to see analytics.</div>
        </div>
      ) : (
        <>
          {/* KPI cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16, marginBottom: 28 }}>
            {[
              { label: 'Total Appointments', value: analytics.totalAppts, icon: '📅', color: branch.color },
              { label: "Today's Appointments", value: analytics.todayAppts, icon: '🗓️', color: '#0e7490' },
              { label: 'This Month', value: analytics.monthAppts, icon: '📆', color: '#7c3aed' },
              { label: 'Completion Rate', value: `${analytics.completedRate}%`, icon: '✅', color: '#16a34a' },
              { label: 'Total Patients', value: analytics.totalPatients, icon: '👥', color: '#d97706' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 16, padding: '20px 16px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)', borderTop: `3px solid ${s.color}` }}>
                <div style={{ fontSize: 24 }}>{s.icon}</div>
                <div style={{ fontSize: 30, fontFamily: 'Playfair Display,serif', color: '#0a1628', fontWeight: 700, margin: '8px 0 4px' }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Line chart - 7 days */}
          <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', marginBottom: 20 }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628', marginBottom: 20 }}>Last 7 Days Activity</h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={analytics.last7}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 13 }} />
                <Legend />
                <Line type="monotone" dataKey="appointments" stroke={branch.color} strokeWidth={2.5} dot={{ fill: branch.color }} name="Appointments" />
                <Line type="monotone" dataKey="patients" stroke="#0e7490" strokeWidth={2.5} dot={{ fill: '#0e7490' }} name="New Patients" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
            {/* By service */}
            <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628', marginBottom: 20 }}>Top Services</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={analytics.byService} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#64748b' }} width={100} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 13 }} />
                  <Bar dataKey="count" fill={branch.color} radius={[0, 6, 6, 0]} name="Appointments" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* By status */}
            <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628', marginBottom: 20 }}>Appointment Status</h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={analytics.byStatus.filter(s => s.value > 0)} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                    {analytics.byStatus.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                {analytics.byStatus.filter(s => s.value > 0).map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: s.color }} />
                    <span style={{ color: '#64748b' }}>{s.name} ({s.value})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gender breakdown */}
          {analytics.genderData.length > 0 && (
            <div style={{ background: 'white', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 18, color: '#0a1628', marginBottom: 20 }}>Patient Demographics</h3>
              <div style={{ display: 'flex', gap: 20 }}>
                {analytics.genderData.map((g, i) => (
                  <div key={i} style={{ flex: 1, padding: 20, borderRadius: 14, background: `${g.color}10`, border: `2px solid ${g.color}30`, textAlign: 'center' }}>
                    <div style={{ fontSize: 32, fontFamily: 'Playfair Display,serif', color: g.color, fontWeight: 700 }}>{g.value}</div>
                    <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>{g.name} Patients</div>
                    <div style={{ fontSize: 13, color: g.color, fontWeight: 600, marginTop: 6 }}>
                      {analytics.totalPatients ? Math.round(g.value / analytics.totalPatients * 100) : 0}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
