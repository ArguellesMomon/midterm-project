import React, { useMemo, useState, useRef } from 'react'
import spacesData from '../data/spaces.json'
import SpaceCard from '../components/SpaceCard'
import Hero from '../components/Hero'
import ListSpaceBand from '../components/ListSpaceBand'
import Container from '../components/Container'
import Collapsible from '../components/Collapsible'
import EmptyState from '../components/EmptyState'
import Button from '../components/Button'
import useFavorites from '../hooks/useFavorites'
import Icon, { HeartFilledIcon } from '../components/Icon'

// Amenities shared by every space (like Wi-Fi) make useless filter chips —
// only surface ones that actually distinguish spaces from each other.
function getFilterableAmenities(spaces) {
  const counts = {}
  spaces.forEach((s) => {
    s.amenities.forEach((a) => {
      counts[a] = (counts[a] || 0) + 1
    })
  })
  return Object.keys(counts)
    .filter((a) => counts[a] >= 2 && counts[a] < spaces.length)
    .sort()
}

function FilterCountBadge({ count }) {
  if (!count) return null
  return (
    <span className="rounded-full bg-terracotta-600 px-2 py-0.5 text-xs font-semibold text-white">
      {count}
    </span>
  )
}

export default function Home() {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [selectedAmenities, setSelectedAmenities] = useState([])
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const { favorites, isFavorite } = useFavorites()
  const resultsRef = useRef(null)

  const filterableAmenities = useMemo(() => getFilterableAmenities(spacesData), [])
  const cities = useMemo(
    () => Array.from(new Set(spacesData.map((s) => s.location))).sort(),
    []
  )

  function toggleAmenity(amenity) {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    )
  }

  function clearFilters() {
    setQ('')
    setPriceRange('')
    setSelectedAmenities([])
    setFavoritesOnly(false)
  }

  function browseCity(city) {
    setQ(city)
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const filtered = spacesData
    .filter(
      (s) =>
        s.name.toLowerCase().includes(q.toLowerCase()) ||
        s.location.toLowerCase().includes(q.toLowerCase())
    )
    .filter((s) => {
      if (!priceRange) return true
      const price = s.price
      switch (priceRange) {
        case '0-200':
          return price >= 0 && price <= 200
        case '201-400':
          return price >= 201 && price <= 400
        case '401-600':
          return price >= 401 && price <= 600
        case '601-800':
          return price >= 601 && price <= 800
        case '801-1000':
          return price >= 801 && price <= 1000
        case '1000+':
          return price > 1000
        default:
          return true
      }
    })
    .filter((s) => selectedAmenities.every((a) => s.amenities.includes(a)))
    .filter((s) => !favoritesOnly || isFavorite(s.id))
    .sort((a, b) => {
      if (sort === 'lowToHigh') return a.price - b.price
      if (sort === 'highToLow') return b.price - a.price
      return 0
    })

  const hasActiveFilters =
    q || priceRange || selectedAmenities.length > 0 || favoritesOnly
  const activeFilterCount = selectedAmenities.length + (favoritesOnly ? 1 : 0)

  return (
    <>
      <Hero
        q={q}
        setQ={setQ}
        sort={sort}
        setSort={setSort}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        spaceCount={spacesData.length}
        cityCount={cities.length}
      />

      {/* Browse by city — a real, data-derived navigation shortcut.
          Collapsed by default so it doesn't dominate the page, especially
          on mobile where 12 chips at once feels like a wall of buttons. */}
      <section className="py-8">
        <Container>
          <Collapsible title="Browse by city">
            <div className="flex flex-wrap gap-2">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => browseCity(city)}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-coffee-700 transition-colors hover:border-terracotta-600 hover:text-terracotta-600"
                >
                  {city}
                </button>
              ))}
            </div>
          </Collapsible>
        </Container>
      </section>

      <div ref={resultsRef} />
      <Container className="py-4 pb-16">
        {/* Amenity + favorites filter chips — also collapsed by default */}
        <div className="mb-6 border-b border-border pb-2">
          <Collapsible
            title="Filters"
            badge={<FilterCountBadge count={activeFilterCount} />}
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFavoritesOnly((v) => !v)}
                aria-pressed={favoritesOnly}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                  favoritesOnly
                    ? 'border-terracotta-600 bg-terracotta-600 text-white'
                    : 'border-border bg-surface text-coffee-700 hover:border-terracotta-600'
                }`}
              >
                {favoritesOnly ? (
                  <HeartFilledIcon className="h-4 w-4" />
                ) : (
                  <Icon name="heart" className="h-4 w-4" />
                )}
                Favorites {favorites.length > 0 && `(${favorites.length})`}
              </button>

              {filterableAmenities.map((amenity) => {
                const active = selectedAmenities.includes(amenity)
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    aria-pressed={active}
                    className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'border-terracotta-600 bg-terracotta-600 text-white'
                        : 'border-border bg-surface text-coffee-700 hover:border-terracotta-600'
                    }`}
                  >
                    {amenity}
                  </button>
                )
              })}
            </div>
          </Collapsible>
        </div>

        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold text-coffee-900">
            {hasActiveFilters ? 'Search results' : 'Popular spaces'}
          </h2>
          <span className="text-sm text-coffee-500">
            {filtered.length} of {spacesData.length} spaces
          </span>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No spaces match your filters"
            message="Try a different keyword, location, price range, or amenity."
            action={
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((space) => (
              <SpaceCard key={space.id} space={space} />
            ))}
          </div>
        )}
      </Container>

      <ListSpaceBand />
    </>
  )
}
