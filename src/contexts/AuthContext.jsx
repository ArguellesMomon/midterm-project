import React from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import AuthContext from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('ss_user', null)

  const login = (username) => {
    if (username.trim()) {
      const u = { username }
      setUser(u)
      return { success: true, user: u }
    }
    return { success: false, message: 'Please enter a username.' }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
