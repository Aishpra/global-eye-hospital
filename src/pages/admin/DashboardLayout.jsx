// src/pages/admin/DashboardLayout.jsx
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { BRANCHES } from '../../data/branches'

export default function DashboardLayout() {
  const { userProfile, logout } = useAuth()
  const navigate = useNavigate()
  const branch = BRANCHES[userProfile?.branch] || BRANCHES.kathmandu

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
    { to: '/admin/appointments', label: 'Appointments', icon: '📅' },
    { to: '/admin/patients', label: 'Patients', icon: '👥' },
    { to: '/admin/analytics', label: 'Analytics', icon: '📈' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f6ff' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, background: '#0a1628', display: 'flex', flexDirection: 'column',
        position: 'sticky', top: 0, height: '100vh', flexShrink: 0
      }}>
        {/* Logo */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg,#1a56db,#0e7490)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👁️</div>
            <div>
              <div style={{ color: 'white', fontFamily: 'Playfair Display,serif', fontSize: 14, lineHeight: 1.2 }}>Global Eye</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Admin Panel</div>
            </div>
          </div>
          {/* Branch badge */}
          <div style={{ marginTop: 14, padding: '8px 12px', borderRadius: 10, background: `${branch.color}22`, border: `1px solid ${branch.color}44`, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>{branch.emoji}</span>
            <div>
              <div style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>{branch.name} Branch</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>{userProfile?.name || userProfile?.email}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map(item => (
            <NavLink
              key={item.to} to={item.to} end={item.end}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 12px', borderRadius: 10, textDecoration: 'none',
                fontSize: 14, fontWeight: 500, transition: 'all .15s',
                background: isActive ? `${branch.color}33` : 'transparent',
                color: isActive ? 'white' : 'rgba(255,255,255,0.55)',
                borderLeft: isActive ? `3px solid ${branch.color}` : '3px solid transparent',
              })}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <a href="/" target="_blank" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 10, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 13 }}>
            🌐 View Website
          </a>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 10, background: 'rgba(220,38,38,0.15)', color: '#fca5a5', border: 'none', cursor: 'pointer', fontSize: 13, fontFamily: 'DM Sans,sans-serif', textAlign: 'left' }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </main>
    </div>
  )
}
