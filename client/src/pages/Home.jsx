import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CarCard from '../components/CarCard'
import { cars } from '../data/cars'
import { brands } from '../data/brands'
import { bodyTypes, fuels } from '../data/filters'

function Tile({ to, label }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between rounded-2xl border border-line bg-white p-6 transition hover:border-ink"
    >
      <span className="text-lg font-medium">{label}</span>
      <ArrowRight size={18} className="text-muted" />
    </Link>
  )
}

export default function Home() {
  const featured = cars.slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-widest text-muted">Cars in Nepal, simplified</p>
        <h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
          Find the car that fits your life.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          Explore electric, petrol and diesel cars from every major brand, with specs and prices in one place.
        </p>
        <Link
          to="/cars"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition hover:bg-accent"
        >
          Explore cars <ArrowRight size={16} />
        </Link>
      </section>

      {/* By body type */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">Browse by body type</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bodyTypes.map((t) => (
            <Tile key={t} to={`/cars?body=${t}`} label={t} />
          ))}
        </div>
      </section>

      {/* By fuel */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">Browse by fuel</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fuels.map((f) => (
            <Tile key={f} to={`/cars?fuel=${f}`} label={f} />
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Popular brands</h2>
          <Link to="/brands" className="text-sm text-muted hover:text-ink">View all →</Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {brands.map((b) => (
            <Link
              key={b.slug}
              to={`/brands/${b.slug}`}
              className="rounded-full border border-line bg-white px-5 py-2 text-sm transition hover:border-ink"
            >
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Featured</h2>
          <Link to="/cars" className="text-sm text-muted hover:text-ink">View all →</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      </section>
    </>
  )
}