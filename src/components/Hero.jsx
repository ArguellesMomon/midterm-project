import React from "react"
import SearchBar from "./SearchBar"

export default function Hero({ q, setQ, sort, setSort, priceRange, setPriceRange }) {
  return (
    <section
      className="relative h-[60vh] flex flex-col justify-center items-center text-center text-white bg-cover bg-center"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/0 to-transparent"></div>

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find Your Perfect <span className="text-[#ffb349]">Space</span>
        </h1>
        <p className="mb-6 text-lg">Search and book the best workspaces around you</p>

        {/* 🔍 Search Bar */}
        <div className="max-w-lg mx-auto mb-4">
          <SearchBar value={q} onChange={setQ} />
        </div>

        {/* 🎚️ Filters */}
        <div className="flex flex-wrap gap-4 justify-center">
          {/* Sort dropdown */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-3 rounded-full border border-gray-300 text-black text-base bg-white shadow-md transition focus:outline-none focus:ring-2 focus:ring-[#5495FF]/50"
          >
            <option value="">Sort by</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>

          {/* Price range dropdown */}
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-3 rounded-full border border-gray-300 text-black text-base bg-white shadow-md transition focus:outline-none focus:ring-2 focus:ring-[#5495FF]/50"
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
      </div>
    </section>
  )
}
