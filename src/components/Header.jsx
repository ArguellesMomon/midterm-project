import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Container from './Container'
import Button from './Button'
import Icon from './Icon'

const navLinkClasses = ({ isActive }) =>
  `text-sm font-semibold transition-colors ${
    isActive ? 'text-terracotta-600' : 'text-coffee-700 hover:text-terracotta-600'
  }`

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-cream/90 backdrop-blur-md">
      <Container className="flex items-center justify-between py-3">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/logo.webp"
            alt=""
            className="h-11 w-11 rounded-xl object-cover shadow-sm"
          />
          <div className="leading-tight">
            <div className="font-extrabold text-coffee-900">
              StudySpot <span className="text-terracotta-600">PH</span>
            </div>
            <div className="hidden text-xs text-coffee-500 sm:block">
              Discover • Book • Study
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={navLinkClasses} end>
            Home
          </NavLink>
          <NavLink to="/dashboard/my-bookings" className={navLinkClasses}>
            My Bookings
          </NavLink>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-terracotta-600">
                {user.username}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          ) : (
            <Button to="/login" size="sm">
              Login
            </Button>
          )}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-coffee-900 md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </Container>

      {/* Mobile nav panel */}
      {menuOpen && (
        <div className="border-t border-border bg-cream md:hidden">
          <Container className="flex flex-col gap-4 py-4">
            <NavLink to="/" className={navLinkClasses} end onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink
              to="/dashboard/my-bookings"
              className={navLinkClasses}
              onClick={() => setMenuOpen(false)}
            >
              My Bookings
            </NavLink>
            {user ? (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-terracotta-600">
                  {user.username}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Button to="/login" size="sm" onClick={() => setMenuOpen(false)}>
                Login
              </Button>
            )}
          </Container>
        </div>
      )}
    </header>
  )
}
