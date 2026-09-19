import React, { useState } from 'react'
import { useBookings } from '../hooks/useBookings'
import Modal from '../components/Modal'
import Button from '../components/Button'
import Container from '../components/Container'
import EmptyState from '../components/EmptyState'
import useDocumentHead from '../hooks/useDocumentHead'

export default function Dashboard() {
  useDocumentHead({ title: 'My Bookings' })
  const { userBookings, cancelBooking } = useBookings()
  const [confirmId, setConfirmId] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)

  return (
    <Container className="py-12">
      <h1 className="mb-6 font-display text-2xl font-semibold text-coffee-900">My Bookings</h1>

      {userBookings.length === 0 ? (
        <EmptyState
          icon="clock"
          title="You have no bookings yet"
          message="Browse spaces and book one to see it here."
          action={<Button to="/">Browse spaces</Button>}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {userBookings.map((b) => (
            <div
              key={b.id}
              className="flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-border sm:flex-row sm:items-center"
            >
              {b.spaceImage && (
                <button
                  type="button"
                  onClick={() => setPreviewImage(b.spaceImage)}
                  className="shrink-0"
                  aria-label={`Preview image for ${b.spaceName}`}
                >
                  <img
                    src={b.spaceImage}
                    alt=""
                    className="h-40 w-full rounded-xl object-cover sm:h-24 sm:w-32"
                  />
                </button>
              )}

              <div className="flex-1">
                <div className="font-bold text-coffee-900">{b.spaceName}</div>
                <div className="text-sm text-coffee-500">
                  {b.date} • {b.timeSlot}
                </div>
                <div className="text-sm text-coffee-500">Price: ₱{b.price}</div>
                {b.note && (
                  <div className="mt-1 text-sm italic text-coffee-500">Note: {b.note}</div>
                )}
              </div>

              <Button variant="outline" size="sm" onClick={() => setConfirmId(b.id)}>
                Cancel
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Cancel confirmation */}
      {confirmId && (
        <Modal onClose={() => setConfirmId(null)} labelledBy="cancel-booking-title">
          <h3 id="cancel-booking-title" className="text-lg font-bold text-coffee-900">
            Confirm cancellation
          </h3>
          <p className="mt-2 text-sm text-coffee-500">
            Are you sure you want to cancel this booking?
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setConfirmId(null)}>
              No, keep it
            </Button>
            <Button
              size="sm"
              onClick={() => {
                cancelBooking(confirmId)
                setConfirmId(null)
              }}
            >
              Yes, cancel
            </Button>
          </div>
        </Modal>
      )}

      {/* Image preview */}
      {previewImage && (
        <Modal onClose={() => setPreviewImage(null)}>
          <img
            src={previewImage}
            alt="Space preview"
            className="max-h-[70vh] w-full rounded-lg object-contain"
          />
        </Modal>
      )}
    </Container>
  )
}
