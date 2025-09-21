import React, { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useAuth } from './AuthContext'


const BookingContext = createContext(null)


export function BookingProvider({ children }){
// bookings keyed by username -> array
const [bookingsMap, setBookingsMap] = useLocalStorage('ss_bookings', {})
const { user } = useAuth()


const userBookings = useMemo(()=>{
if(!user) return []
return bookingsMap[user.username] || []
},[bookingsMap, user])


function addBooking(booking){
if(!user) throw new Error('Not authenticated')
setBookingsMap(prev=>{
const copy = {...prev}
copy[user.username] = [...(copy[user.username]||[]), booking]
return copy
})
}
function cancelBooking(bookingId){
if(!user) throw new Error('Not authenticated')
setBookingsMap(prev=>{
const copy = {...prev}
copy[user.username] = (copy[user.username]||[]).filter(b=>b.id !== bookingId)
return copy
})
}


return (
<BookingContext.Provider value={{userBookings, addBooking, cancelBooking}}>
{children}
</BookingContext.Provider>
)
}


export function useBookings(){
return useContext(BookingContext)
}