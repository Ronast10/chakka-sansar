import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import CarCard from '../components/CarCard'
import { cars } from '../data/cars'
import { brands } from '../data/brands'
import { bodyTypes, drivetrains, fuels, priceRanges } from '../data/filters'

const toOptions = (list) => list.map((v) => ({ value: v, label: v }))

function FilterGroup({ title, options, value, onChange }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            onClick={() => onChange(value === o.value ? '' : o.value)}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              value === o.value
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-white text-muted hover:border-ink hover:text-ink'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Cars() {
  const [params, setParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)

  const brand = params.get('brand') || ''
  const body = params.get('body') || ''
  const drive = params.get('drive') || ''
  const fuel = params.get('fuel') || ''
  const price = params.get('price') || ''
  const q = params.get('q') || ''
  const sort = params.get('sort') || ''

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const range = priceRanges.find((r) => r.value === price)

  let results = cars.filter(
    (c) =>
      (!brand || c.brand === brand) &&
      (!body || c.bodyType === body) &&
      (!drive || c.drivetrain === drive) &&
      (!fuel || c.fuel === fuel) &&
      (!range || (c.price >= range.min && c.price < range.max)) &&
      c.name.toLowerCase().includes(q.toLowerCase())
  )

  if (sort === 'price-asc') results = [...results].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') results = [...results].sort((a, b) => b.price - a.price)

  const hasFilters = brand || body || drive || fuel || price || q

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Cars</h1>
      <p className="mt-2 text-muted">Browse by brand, body type, drivetrain, fuel and price.</p>

      {/* Search + sort + mobile filter button */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={q}
            onChange={(e) => setParam('q', e.target.value)}
            placeholder="Search cars"
            className="w-full rounded-full border border-line bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-ink"
          />
        </div>

        <select
          value={sort}
          onChange={(e) => setParam('sort', e.target.value)}
          className="rounded-full border border-line bg-white px-4 py-2 text-sm outline-none focus:border-ink"
        >
          <option value="">Sort: Default</option>
          <option value="price-asc">Price: Low to high</option>
          <option value="price-desc">Price: High to low</option>
        </select>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm lg:hidden"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} space-y-8 lg:block`}>
          <FilterGroup
            title="Brand"
            options={brands.map((b) => ({ value: b.slug, label: b.name }))}
            value={brand}
            onChange={(v) => setParam('brand', v)}
          />
          <FilterGroup title="Body type" options={toOptions(bodyTypes)} value={body} onChange={(v) => setParam('body', v)} />
          <FilterGroup title="Drivetrain" options={toOptions(drivetrains)} value={drive} onChange={(v) => setParam('drive', v)} />
          <FilterGroup title="Fuel" options={toOptions(fuels)} value={fuel} onChange={(v) => setParam('fuel', v)} />
          <FilterGroup title="Price" options={priceRanges} value={price} onChange={(v) => setParam('price', v)} />

          {hasFilters && (
            <button onClick={() => setParams({})} className="text-sm underline text-muted hover:text-ink">
              Clear all filters
            </button>
          )}
        </aside>

        {/* Results */}
        <div>
          <p className="mb-6 text-sm text-muted">
            {results.length} {results.length === 1 ? 'car' : 'cars'} found
          </p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
          {results.length === 0 && (
            <p className="mt-16 text-center text-muted">No cars match these filters.</p>
          )}
        </div>
      </div>
    </section>
  )
}