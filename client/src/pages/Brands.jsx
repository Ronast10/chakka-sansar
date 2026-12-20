import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search } from 'lucide-react'
import { brands } from '../data/brands'
import { cars } from '../data/cars'

// Auto-loads every logo file from src/assets/brands matching the brand's slug
const logoFiles = import.meta.glob('/src/assets/brands/*.{webp,svg,png,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const getLogo = (slug) => {
  const target = slug.toLowerCase()
  const match = Object.entries(logoFiles).find(([path]) => {
    const fileName = path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
    return fileName === target
  })
  return match ? match[1] : null
}

export default function Brands() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('All')

  const countries = useMemo(
    () => ['All', ...new Set(brands.map((b) => b.country))],
    []
  )

  const filtered = useMemo(() => {
    return brands.filter((b) => {
      const matchesCountry = country === 'All' || b.country === country
      const matchesQuery =
        b.name.toLowerCase().includes(query.toLowerCase()) ||
        b.country.toLowerCase().includes(query.toLowerCase())
      return matchesCountry && matchesQuery
    })
  }, [query, country])

  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      {/* Header */}
      <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Directory · {brands.length} Manufacturers
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            Brands
          </h1>
          <p className="mt-2 max-w-lg text-muted">
            Explore automakers available in Nepal—compare lineups, EV pioneers, and everyday classics.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand or country..."
            className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-ink"
          />
        </div>
      </div>

      {/* Country filter pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {countries.map((c) => {
          const active = country === c
          return (
            <button
              key={c}
              onClick={() => setCountry(c)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-ink text-white'
                  : 'border border-line bg-white text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {c}
            </button>
          )
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-line bg-white py-16 text-center">
          <p className="text-sm text-muted">No brands match “{query}”.</p>
          <button
            onClick={() => {
              setQuery('')
              setCountry('All')
            }}
            className="mt-3 text-xs font-medium underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => {
            const count = cars.filter((c) => c.brand === b.slug).length
            const logo = getLogo(b.slug)

            return (
              <Link
                key={b.slug}
                to={`/brands/${b.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-md"
              >
                <div>
                  {/* Top row: wide logo frame + arrow */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-16 w-28 items-center justify-center rounded-xl bg-stone-50 p-3 ring-1 ring-inset ring-stone-200/70">
                      {logo ? (
                        <img
                          src={logo}
                          alt={`${b.name} logo`}
                          className="max-h-full max-w-full object-contain mix-blend-multiply"
                        />
                      ) : (
                        <span className="text-xl font-bold text-ink">{b.name[0]}</span>
                      )}
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-muted transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                  </div>

                  {/* Title & meta */}
                  <div className="mt-5 flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight">{b.name}</h3>
                    {b.founded && (
                      <span className="text-xs text-muted">Est. {b.founded}</span>
                    )}
                  </div>

                  {/* Short brand bio from brands.js */}
                  {b.about && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {b.about}
                    </p>
                  )}
                </div>

                {/* Bottom footer bar */}
                <div className="mt-6 flex items-center justify-between border-t border-line/70 pt-4 text-xs">
                  <span className="font-medium text-muted">{b.country}</span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-medium ${
                      count > 0
                        ? 'bg-stone-100 text-ink'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {count > 0
                      ? `${count} ${count === 1 ? 'model' : 'models'}`
                      : 'Coming soon'}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}