import { useContext } from 'react'
import BookingContext from '../contexts/booking-context'

export function useBookings() {
  return useContext(BookingContext)
}
