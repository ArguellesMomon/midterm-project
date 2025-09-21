import React from "react"
import SearchBar from "./SearchBar"

export default function Hero({ q, setQ }) {
  return (
    <section
      className="relative h-[55vh] flex flex-col justify-center items-center text-center text-white bg-cover bg-center"
      style={{

      }}
    >
<div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/0 to-transparent"></div>


      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
  Find Your Perfect <span className="text-[#d29847]">Space</span>
</h1>
        <p className="mb-6 text-lg">Search and book the best workspaces around you</p>

        <div className="max-w-lg mx-auto">
          <SearchBar value={q} onChange={setQ} />
        </div>
      </div>
    </section>
  )
}
