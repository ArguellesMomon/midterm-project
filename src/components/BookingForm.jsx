import React, { useState } from 'react'
import { useBookings } from '../hooks/useBookings'
import Button from './Button'

// How far in advance a booking can be made. Prevents someone from picking a
// date years out for a slot that will never realistically be honored.
const MAX_ADVANCE_DAYS = 90
const NOTE_MAX_LENGTH = 200

function toDateInputValue(date) {
  return date.toISOString().split('T')[0]
}

export default function BookingForm({ space, onClose }) {
  const { addBooking, userBookings } = useBookings()
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [note, setNote] = useState('')
  const [dateError, setDateError] = useState(null)
  const [formError, setFormError] = useState(null)
  const [success, setSuccess] = useState(null)

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const maxDate = new Date(today)
  maxDate.setDate(maxDate.getDate() + MAX_ADVANCE_DAYS)

  function validateDate(value) {
    if (!value) return null
    const selected = new Date(value)
    if (selected < today) {
      return 'Please select today or a future date.'
    }
    if (selected > maxDate) {
      return `Bookings can only be made up to ${MAX_ADVANCE_DAYS} days in advance.`
    }
    return null
  }

  function handleDateChange(e) {
    const value = e.target.value
    setDate(value)
    setDateError(validateDate(value))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError(null)
    setSuccess(null)

    const dateValidationError = validateDate(date)
    if (dateValidationError) {
      setDateError(dateValidationError)
      return
    }

    const alreadyBooked = userBookings.some(
      (b) => b.spaceId === space.id && b.date === date && b.timeSlot === timeSlot
    )

    if (alreadyBooked) {
      setFormError('You already booked this space for the same date and time.')
      return
    }

    const newBooking = {
      id: Date.now(),
      spaceId: space.id,
      spaceName: space.name,
      spaceImage: space.main_image,
      date,
      timeSlot,
      price: space.price,
      note: note.trim(),
    }

    addBooking(newBooking)
    setSuccess('Booking confirmed! Check "My Bookings" to view details.')

    if (onClose) {
      setTimeout(onClose, 1500)
    }

    setDate('')
    setTimeSlot('')
    setNote('')
    setDateError(null)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-border"
    >
      <h3 className="text-lg font-bold text-coffee-900">Book this space</h3>

      {formError && (
        <div className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
          {formError}
        </div>
      )}
      {success && (
        <div className="rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-700">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-date" className="mb-1 block text-sm font-medium text-coffee-700">
            Date
          </label>
          <input
            id="booking-date"
            type="date"
            value={date}
            min={toDateInputValue(today)}
            max={toDateInputValue(maxDate)}
            onChange={handleDateChange}
            required
            aria-invalid={Boolean(dateError)}
            aria-describedby={dateError ? 'booking-date-error' : undefined}
            className={`w-full rounded-lg border bg-cream px-3 py-2 text-coffee-900 focus:outline-none focus:ring-2 ${
              dateError
                ? 'border-red-400 focus:border-red-500 focus:ring-red-400/30'
                : 'border-border focus:border-terracotta-600 focus:ring-terracotta-600/30'
            }`}
          />
          {dateError && (
            <p id="booking-date-error" className="mt-1 text-xs font-medium text-red-600">
              {dateError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-slot" className="mb-1 block text-sm font-medium text-coffee-700">
            Time Slot
          </label>
          <select
            id="booking-slot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
            className="w-full rounded-lg border border-border bg-cream px-3 py-2 text-coffee-900 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-600/30"
          >
            <option value="">-- Select --</option>
            {space.time_slots?.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor="booking-note" className="block text-sm font-medium text-coffee-700">
            Note (optional)
          </label>
          <span className="text-xs text-coffee-500">
            {note.length}/{NOTE_MAX_LENGTH}
          </span>
        </div>
        <textarea
          id="booking-note"
          value={note}
          onChange={(e) => setNote(e.target.value.slice(0, NOTE_MAX_LENGTH))}
          maxLength={NOTE_MAX_LENGTH}
          rows={2}
          placeholder="e.g. window seat, arriving a few minutes late"
          className="w-full rounded-lg border border-border bg-cream px-3 py-2 text-coffee-900 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-600/30"
        />
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <div className="text-lg font-bold text-coffee-900">
          Total: <span className="text-terracotta-600">₱{space.price}</span>
        </div>
        <Button type="submit" disabled={Boolean(dateError)}>
          Confirm Booking
        </Button>
      </div>
    </form>
  )
}
