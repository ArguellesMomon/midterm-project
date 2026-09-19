import React from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'
import spacesData from '../data/spaces.json'

export default function Footer() {
  // Real cities from the data, not a hardcoded list that could drift out of sync.
  const cities = Array.from(new Set(spacesData.map((s) => s.location))).sort().slice(0, 6)

  return (
    <footer className="mt-20 border-t border-border bg-cream-100">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-3">
        <div>
          <Link to="/" className="font-display text-xl font-semibold text-coffee-900">
            StudySpot <span className="text-terracotta-600">PH</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-coffee-500">
            Helping students and remote workers find a good place to focus,
            across cafes, coworking spaces, and study hubs in the Philippines.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-coffee-900">
            Quick links
          </h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-coffee-500">
            <li>
              <Link to="/" className="hover:text-terracotta-600">
                Browse spaces
              </Link>
            </li>
            <li>
              <Link to="/dashboard/my-bookings" className="hover:text-terracotta-600">
                My Bookings
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-terracotta-600">
                Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-coffee-900">
            Popular cities
          </h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-coffee-500">
            {cities.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="py-6 text-center text-xs text-coffee-500/80">
          © {new Date().getFullYear()} StudySpot PH. Built for demo purposes.
        </Container>
      </div>
    </footer>
  )
}
