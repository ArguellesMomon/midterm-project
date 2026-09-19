import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useNavigate, useLocation } from 'react-router-dom'
import Button from '../components/Button'
import useDocumentHead from '../hooks/useDocumentHead'

export default function LoginPage() {
  useDocumentHead({ title: 'Login' })
  const { login } = useAuth()
  const [username, setUsername] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  function handleLogin(e) {
    e.preventDefault()
    const { success, message } = login(username)

    if (success) {
      // Send the user back wherever they were headed (e.g. a space detail
      // page), defaulting to home if they arrived here directly.
      const redirectTo = location.state?.from || '/'
      navigate(redirectTo)
    } else {
      setError(message || 'Please enter a username.')
    }
  }

  return (
    <div className="grid min-h-[calc(100vh-73px)] grid-cols-1 lg:grid-cols-2">
      {/* Brand panel — replaces the "card floating on empty page" pattern
          with a proper two-panel layout. */}
      <div className="bg-dot-grid relative hidden items-center justify-center bg-coffee-900 p-12 text-white lg:flex">
        <div
          className="bg-dot-grid pointer-events-none absolute inset-0 text-white/[0.06]"
          aria-hidden="true"
        />
        <div className="relative max-w-sm">
          <img src="/logo.webp" alt="" className="h-16 w-16 rounded-2xl shadow-lg" />
          <h2 className="mt-6 font-display text-3xl font-semibold leading-tight">
            Your next great study session starts here.
          </h2>
          <p className="mt-4 text-white/70">
            Log in to book cafes, coworking spaces, and study hubs across the
            Philippines — and keep track of every reservation in one place.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-semibold text-coffee-900">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-coffee-500">
            Sign in to book and manage your study spaces.
          </p>

          <form onSubmit={handleLogin} className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="username" className="mb-1 block text-sm font-medium text-coffee-700">
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                className="w-full rounded-lg border border-border bg-cream px-3 py-2.5 text-coffee-900 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-600/30"
              />
            </div>

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}

            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-coffee-500">
            This is a demo login — any username works, no password needed.
          </p>
        </div>
      </div>
    </div>
  )
}
