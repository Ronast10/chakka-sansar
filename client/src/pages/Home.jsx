import { Link } from 'react-router-dom'
import { Car, Bike, Gauge, ArrowRight } from 'lucide-react'
import VehicleCard from '../components/VehicleCard'
import { vehicles } from '../data/vehicles'

const categories = [
  { type: 'car', label: 'Cars', icon: Car },
  { type: 'bike', label: 'Bikes', icon: Bike },
  { type: 'scooter', label: 'Scooters', icon: Gauge },
]

export default function Home() {
  const featured = vehicles.slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-widest text-muted">Vehicles, simplified</p>
        <h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
          Every ride, one place.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          Explore, compare and choose from cars, bikes and scooters in Nepal.
        </p>
        <Link
          to="/vehicles"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition hover:bg-accent"
        >
          Explore vehicles <ArrowRight size={16} />
        </Link>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {categories.map(({ type, label, icon: Icon }) => (
            <Link
              key={type}
              to={`/vehicles?type=${type}`}
              className="flex items-center justify-between rounded-2xl border border-line bg-white p-6 transition hover:border-ink"
            >
              <div className="flex items-center gap-4">
                <Icon size={26} strokeWidth={1.5} />
                <span className="text-lg font-medium">{label}</span>
              </div>
              <ArrowRight size={18} className="text-muted" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Featured</h2>
          <Link to="/vehicles" className="text-sm text-muted hover:text-ink">
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>
    </>
  )
}