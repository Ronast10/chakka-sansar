import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import VehicleCard from '../components/VehicleCard'
import { vehicles } from '../data/vehicles'

const tabs = [
  { value: 'all', label: 'All' },
  { value: 'car', label: 'Cars' },
  { value: 'bike', label: 'Bikes' },
  { value: 'scooter', label: 'Scooters' },
]

export default function Vehicles() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') || 'all'
  const query = params.get('q') || ''

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'all') next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const filtered = vehicles.filter((v) => {
    const matchType = type === 'all' || v.type === type
    const matchQuery = `${v.name} ${v.brand}`.toLowerCase().includes(query.toLowerCase())
    return matchType && matchQuery
  })

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Vehicles</h1>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.value}
              onClick={() => setParam('type', t.value)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                type === t.value
                  ? 'border-ink bg-ink text-white'
                  : 'border-line text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setParam('q', e.target.value)}
            placeholder="Search name or brand"
            className="w-full rounded-full border border-line bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-ink md:w-72"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((v) => (
          <VehicleCard key={v.id} vehicle={v} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-muted">No vehicles found.</p>
      )}
    </section>
  )
}