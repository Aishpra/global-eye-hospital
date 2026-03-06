// src/pages/LoginPage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [branch, setBranch] = useState('kathmandu')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const branches = [
    { id: 'kathmandu', label: 'Kathmandu', emoji: '🏙️', color: '#1a56db' },
    { id: 'itahari', label: 'Itahari', emoji: '🌄', color: '#0e7490' },
    { id: 'lalitpur', label: 'Lalitpur', emoji: '🏔️', color: '#7c3aed' },
  ]

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await login(email, password)
      navigate('/admin')
    } catch {
      setError('Invalid email or password. Please try again.')
    }
    setLoading(false)
  }

  const sel = branches.find(b => b.id === branch)

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0a1628,#0f2952)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: 'white', borderRadius: 24, padding: 40, width: '100%', maxWidth: 440, boxShadow: '0 24px 80px rgba(0,0,0,0.4)', animation: 'fadeInUp .4s ease' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: 'linear-gradient(135deg,#1a56db,#0e7490)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, margin: '0 auto 14px' }}>👁️</div>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: 24, color: '#0a1628' }}>Staff Login</h2>
          <p style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Select your branch to continue</p>
        </div>

        {/* Branch picker */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 24 }}>
          {branches.map(b => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBranch(b.id)}
              style={{
                padding: '12px 8px', borderRadius: 12,
                border: `2px solid ${branch === b.id ? b.color : '#e2e8f0'}`,
                background: branch === b.id ? (b.id === 'kathmandu' ? '#eff6ff' : b.id === 'itahari' ? '#ecfeff' : '#f5f3ff') : 'white',
                color: branch === b.id ? b.color : '#64748b',
                cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                transition: 'all .2s', fontFamily: 'DM Sans,sans-serif'
              }}
            >
              <span style={{ fontSize: 22 }}>{b.emoji}</span>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{b.label}</span>
            </button>
          ))}
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#0a1628', marginBottom: 6 }}>Email Address</label>
            <input
              type="email" required value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder={`${branch}@globaleyehospital.org`}
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: 14, outline: 'none', fontFamily: 'DM Sans,sans-serif' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#0a1628', marginBottom: 6 }}>Password</label>
            <input
              type="password" required value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', background: '#f8fafc', fontSize: 14, outline: 'none', fontFamily: 'DM Sans,sans-serif' }}
            />
          </div>

          {error && (
            <div style={{ background: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: 8, fontSize: 13 }}>
              {error}
            </div>
          )}

          <button
            type="submit" disabled={loading}
            style={{
              padding: '14px', borderRadius: 30, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
              background: loading ? '#94a3b8' : `linear-gradient(135deg,${sel.color},${sel.color}cc)`,
              color: 'white', fontSize: 15, fontWeight: 700, fontFamily: 'DM Sans,sans-serif',
              marginTop: 4, transition: 'all .2s',
              boxShadow: loading ? 'none' : `0 6px 20px ${sel.color}55`
            }}
          >
            {loading ? '⏳ Signing in...' : `Login as ${sel.label} Staff →`}
          </button>
        </form>

        {/* Setup note */}
        <div style={{ marginTop: 20, padding: 14, background: '#f8fafc', borderRadius: 10, fontSize: 12, color: '#64748b', lineHeight: 1.6 }}>
          <strong style={{ color: '#0a1628' }}>🔧 Setup Note:</strong> Create staff accounts in Firebase Authentication, then add a document in <code>staff/{'{uid}'}</code> with <code>branch: "kathmandu"</code> and <code>role: "admin"</code>.
        </div>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <a href="/" style={{ fontSize: 13, color: '#64748b', textDecoration: 'none' }}>← Back to Website</a>
        </div>
      </div>
    </div>
  )
}
