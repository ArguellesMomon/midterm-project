import React, { useEffect, useState } from 'react'
import spacesData from '../data/spaces.json'
import SpaceCard from '../components/SpaceCard'
import Hero from '../components/Hero'

export default function Home() {
  const [spaces, setSpaces] = useState([])
  const [q, setQ] = useState('')

  useEffect(() => {
    setSpaces(spacesData)
  }, [])

  const filtered = spaces.filter(s =>
    s.name.toLowerCase().includes(q.toLowerCase()) ||
    s.location.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <>
      {/* ✅ Hero includes search bar */}
      <Hero q={q} setQ={setQ} />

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
