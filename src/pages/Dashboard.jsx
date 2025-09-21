import React, { useState } from 'react'
import { useBookings } from '../contexts/BookingContext'
import Modal from '../components/Modal'

export default function Dashboard() {
  const { userBookings, cancelBooking } = useBookings()
  const [confirmId, setConfirmId] = useState(null)

  return (
    <main className="container">
      <h2>My Bookings</h2>
      {userBookings.length === 0 ? (
        <div className="card">You have no bookings yet.</div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {userBookings.map((b) => (
            <div
              className="card"
              key={b.id}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 16,
              }}
            >
              {/* ✅ Image stays on the left */}
              {b.spaceImage && (
                <img
                  src={b.spaceImage}
                  alt={b.spaceName}
                  style={{
                    width: 140,
                    height: 100,
                    objectFit: 'cover',
                    borderRadius: 8,
                  }}
                />
              )}

              {/* ✅ Details in the middle */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{b.spaceName}</div>
                <div className="meta">
                  {b.date} • {b.timeSlot}
                </div>
                <div className="meta">Price: ₱{b.price}</div>
                {b.note && <div className="meta">Note: {b.note}</div>}
              </div>

              {/* ✅ Cancel button on the far right */}
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <button
                  className="button-outline"
                  onClick={() => setConfirmId(b.id)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmId && (
        <Modal onClose={() => setConfirmId(null)}>
          <h3>Confirm cancellation</h3>
          <p>Are you sure you want to cancel this booking?</p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button
              className="button-outline"
              onClick={() => setConfirmId(null)}
            >
              No
            </button>
            <button
              className="button"
              onClick={() => {
                cancelBooking(confirmId)
                setConfirmId(null)
              }}
            >
              Yes, cancel
            </button>
          </div>
        </Modal>
      )}
    </main>
  )
}
