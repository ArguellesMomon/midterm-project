import React from 'react'
import SearchBar from './SearchBar'
import Icon from './Icon'

export default function Hero({
  q,
  setQ,
  sort,
  setSort,
  priceRange,
  setPriceRange,
  spaceCount,
  cityCount,
}) {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* Faint dot-grid texture in the corner for depth, instead of another photo */}
      <div
        className="bg-dot-grid pointer-events-none absolute -right-24 -top-24 h-96 w-96 text-coffee-900/[0.06]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-24 lg:px-8">
        {/* Left: copy + search */}
        <div>
          <span className="inline-block rounded-full bg-terracotta-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-terracotta-700">
            The Philippines' study space directory
          </span>

          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-coffee-900 sm:text-5xl">
            Find your perfect place to <span className="text-terracotta-600">focus</span>
          </h1>

          <p className="mt-4 max-w-md text-base text-coffee-700 sm:text-lg">
            Discover and book cafes, coworking spaces, and study hubs near
            you — see real photos, amenities, and prices before you go.
          </p>

          <div className="mt-8 max-w-lg">
            <SearchBar value={q} onChange={setQ} />
          </div>

          <div className="mt-3 flex flex-wrap gap-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort by"
              className="rounded-full border border-border bg-white px-4 py-2.5 text-sm font-medium text-coffee-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-terracotta-600/30"
            >
              <option value="">Sort by</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>

            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              aria-label="Filter by price range"
              className="rounded-full border border-border bg-white px-4 py-2.5 text-sm font-medium text-coffee-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-terracotta-600/30"
            >
              <option value="">All Prices</option>
              <option value="0-200">₱0 - ₱200</option>
              <option value="201-400">₱201 - ₱400</option>
              <option value="401-600">₱401 - ₱600</option>
              <option value="601-800">₱601 - ₱800</option>
              <option value="801-1000">₱801 - ₱1000</option>
              <option value="1000+">₱1000+</option>
            </select>
          </div>

          {/* Real, data-derived trust signal — not invented numbers */}
          <div className="mt-8 flex items-center gap-6 text-sm text-coffee-500">
            <div>
              <span className="font-display text-xl font-semibold text-coffee-900">
                {spaceCount}
              </span>{' '}
              spaces
            </div>
            <div className="h-4 w-px bg-border" />
            <div>
              <span className="font-display text-xl font-semibold text-coffee-900">
                {cityCount}
              </span>{' '}
              cities
            </div>
            <div className="h-4 w-px bg-border" />
            <div>Book in under a minute</div>
          </div>
        </div>

        {/* Right: the illustration, contained in a framed card instead of a
            full-bleed background — reads as an intentional visual, not
            wallpaper competing with the text on top of it. */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-4 -rotate-2 rounded-[2rem] bg-gold-400/20" />
          <div className="relative rotate-1 overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-black/5">
            <img
              src="/backgroundhome.webp"
              alt="Student studying with coffee at a cozy cafe workspace"
              className="h-[420px] w-full object-cover"
            />
          </div>

          {/* Floating badge — a small, deliberate detail rather than a
              generic drop shadow on everything. */}
          <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 shadow-xl ring-1 ring-border">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-600/10 text-forest-700">
              <Icon name="coffee" className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-coffee-900">Cozy & reliable</div>
              <div className="text-xs text-coffee-500">Verified amenities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
