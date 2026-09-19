import React, { useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useAuth } from '../hooks/useAuth'
import BookingContext from './booking-context'

export function BookingProvider({ children }) {
  // Bookings are stored keyed by username -> array of bookings
  const [bookingsMap, setBookingsMap] = useLocalStorage('ss_bookings', {})
  const { user } = useAuth()

  const userBookings = useMemo(() => {
    if (!user) return []
    return bookingsMap[user.username] || []
  }, [bookingsMap, user])

  function addBooking(booking) {
    if (!user) throw new Error('Not authenticated')
    setBookingsMap((prev) => ({
      ...prev,
      [user.username]: [...(prev[user.username] || []), booking],
    }))
  }

  function cancelBooking(bookingId) {
    if (!user) throw new Error('Not authenticated')
    setBookingsMap((prev) => ({
      ...prev,
      [user.username]: (prev[user.username] || []).filter((b) => b.id !== bookingId),
    }))
  }

  return (
    <BookingContext.Provider value={{ userBookings, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  )
}
