import React, { useEffect, useState } from 'react'
import spacesData from '../data/spaces.json'
import SpaceCard from '../components/SpaceCard'
import Hero from '../components/Hero'

export default function Home() {
  const [spaces, setSpaces] = useState([])
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('')
  const [priceRange, setPriceRange] = useState('')

  useEffect(() => {
    setSpaces(spacesData)
  }, [])

  // ✅ Filtering logic
  const filtered = spaces
    .filter(s =>
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.location.toLowerCase().includes(q.toLowerCase())
    )
    .filter(s => {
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
    .sort((a, b) => {
      if (sort === 'lowToHigh') return a.price - b.price
      if (sort === 'highToLow') return b.price - a.price
      return 0
    })

  return (
    <>
      {/* ✅ Hero with filters */}
      <Hero
        q={q}
        setQ={setQ}
        sort={sort}
        setSort={setSort}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
      />

      <main className="container">
        <section className="grid mt-10">
          {filtered.map(space => <SpaceCard key={space.id} space={space} />)}
        </section>
        <div className="footer">
          Showing {filtered.length} of {spaces.length} spaces
        </div>
      </main>
    </>
  )
}
