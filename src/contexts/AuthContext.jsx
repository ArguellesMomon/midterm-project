import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('ss_user', null)

  const login = (username) => {
    if (username.trim()) {
      const u = { username }
      setUser(u)
      return { success: true, user: u }   // ✅ now returns success
    }
    return { success: false, message: "Invalid username" }
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
