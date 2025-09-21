import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { user, logout } = useAuth()
  const nav = useNavigate()

  function handleLogout() {
    logout()
    nav('/')
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        width: '100%',                   
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(6px)',
        padding: '14px 40px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {/* ✅ Brand */}
<div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
  <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}>
    <div
      style={{
        width: '54px',
        height: '54px',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        flexShrink: 0,
      }}
    >
      <img
        src="/logo.png"
        alt="StudySpot Logo"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
    <div>
      <div
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: '2rem',
          color: 'white',
          lineHeight: 1.2,
          textShadow: '1px 1px 6px rgba(0,0,0,0.25)',
        }}
      >
        StudySpot <span style={{ color: '#d29847' }}>PH</span>
      </div>
      <div
        style={{
          fontSize: '0.95rem',
          color: 'rgba(255,255,255,0.8)',
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 400,
        }}
      >
        Discover • Book • Work • Study
      </div>
    </div>
  </Link>
</div>


      {/* ✅ Navigation */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', fontWeight: 500, textDecoration: 'none' }}>
          Home
        </Link>
        <Link to="/dashboard/my-bookings" style={{ color: 'white', fontWeight: 500, textDecoration: 'none' }}>
          My Bookings
        </Link>

        {user ? (
          <>
            <span style={{ fontSize: '0.9rem', color: '#d29847', fontWeight: 600 }}>
              {user.username}
            </span>
            <button
              onClick={handleLogout}
              style={{
                padding: '8px 16px',
                background: '#b87333',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 600,
                transition: '0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#a0602c')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#b87333')}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{
              padding: '8px 16px',
              background: '#b87333',
              borderRadius: '8px',
              fontWeight: 600,
              color: 'white',
              textDecoration: 'none',
              transition: '0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#a0602c')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#b87333')}
          >
            Login
          </Link>
        )}
      </nav>
    </header>
  )
}
