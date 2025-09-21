import React from 'react'
import { Link } from 'react-router-dom'

export default function SpaceCard({ space }) {
  return (
    <div
      className="space-card"
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'var(--card)', // brown card
        color: 'white',
        boxShadow: '0 4px 14px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.25)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.2)'
      }}
    >
      {/* Image */}
      <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
        <img
          src={space.main_image}
          alt={space.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Body */}
      <div style={{ padding: '16px', flexGrow: 1 }}>
        <h3
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            marginBottom: '8px',
            color: 'var(--accent-dark)', // white
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {space.name}
        </h3>
        <p
          style={{
            fontSize: '0.95rem',
            color: '#f1f1f1',
            lineHeight: 1.4,
            maxHeight: '2.8em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {space.description}
        </p>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '14px 16px',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0,0,0,0.1)',
        }}
      >
        <div
          style={{
            fontWeight: 700,
            color: 'var(--accent)', // gold price
            fontSize: '1rem',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          ₱{space.price}{' '}
          <span style={{ fontWeight: 400, fontSize: '0.85rem', color: 'var(--muted)' }}>
            / Slot
          </span>
        </div>

        <Link
          to={`/space/${space.id}`}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            background: 'var(--card)', // brown
            color: '#fff',
            textDecoration: 'none',
            fontWeight: 600,
            fontFamily: "'Poppins', sans-serif",
            transition: '0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent)')} // gold hover
          onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--card)')}
        >
          View
        </Link>
      </div>
    </div>
  )
}
