import React, { useState } from 'react'
import { useBookings } from '../contexts/BookingContext'

export default function BookingForm({ space, onClose }) {
  const { addBooking, userBookings } = useBookings()
  const [date, setDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const selectedDate = new Date(date)

    if (selectedDate < today) {
      setError('⚠️ You cannot book a past date. Please select today or a future date.')
      return
    }

    const alreadyBooked = userBookings.some(
      (b) =>
        b.spaceId === space.id &&
        b.date === date &&
        b.timeSlot === timeSlot
    )

    if (alreadyBooked) {
      setError('⚠️ You already booked this space for the same date and time.')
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
      note,
    }

    addBooking(newBooking)
    setSuccess('✅ Booking confirmed! Check "My Bookings" to view details.')

    if (onClose) {
      setTimeout(() => {
        onClose()
      }, 1500)
    }

    setDate('')
    setTimeSlot('')
    setNote('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--card)] rounded-xl shadow-xl border border-white/20 p-6 space-y-5 w-full"
    >
      <h3 className="text-xl font-semibold text-white mb-3">Book this space</h3>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 text-red-800 px-4 py-2 rounded-md text-sm font-medium shadow-sm">
          {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="bg-green-100 text-green-800 px-4 py-2 rounded-md text-sm font-medium shadow-sm">
          {success}
        </div>
      )}

      {/* Date + Time Slot in one row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">Date</label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white/90 text-gray-800 border rounded-lg focus:ring-2 focus:ring-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">Time Slot</label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white/90 text-gray-800 border rounded-lg focus:ring-2 focus:ring-[var(--accent)] focus:outline-none"
          >
            <option value="">-- Select --</option>
            {space.time_slots?.map((slot, index) => (
              <option key={index} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Note */}
      <div>
        <label className="block text-sm font-medium text-white/80 mb-1">Note (optional)</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full px-3 py-2 bg-white/90 text-gray-800 border rounded-lg focus:ring-2 focus:ring-[var(--accent)] focus:outline-none"
        />
      </div>

      {/* Total */}
      <div className="text-right text-lg font-semibold text-white">
        Total: <span className="text-[var(#fffff)]">₱{space.price}</span>
      </div>

    {/* Footer */}
<div className="flex items-center justify-center h-20 -mx-6 -mb-6 
                bg-[#833714] border-t border-white/10 rounded-b-xl">
  <button
    type="submit"
    className="px-6 py-3 rounded-lg font-semibold bg-[var(--card)] text-white 
               hover:bg-[var(--accent)] transition-all hover:scale-[1.03] shadow-lg"
  >
    Confirm Booking
  </button>
</div>


    </form>
  )
}
