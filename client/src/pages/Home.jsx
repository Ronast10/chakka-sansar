import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeftRight, Search, Zap, Fuel, Droplets, Leaf } from 'lucide-react'
import TypeImage from '../components/TypeImage'
import BrandLogo from '../components/BrandLogo'
import CarCard from '../components/CarCard'
import { cars } from '../data/cars'
import { brands } from '../data/brands'
import { bodyTypes, fuels } from '../data/filters'

// Each body type / fuel gets its own soft colour. Change these to restyle the page.
const bodyStyles = {
  SUV: 'bg-orange-50 hover:border-orange-300',
  Crossover: 'bg-sky-50 hover:border-sky-300',
  Sedan: 'bg-violet-50 hover:border-violet-300',
  Hatchback: 'bg-emerald-50 hover:border-emerald-300',
  MPV: 'bg-amber-50 hover:border-amber-300',
}

const fuelStyles = {
  Electric: { Icon: Zap, tile: 'bg-emerald-50 hover:border-emerald-300', badge: 'bg-emerald-100 text-emerald-700', note: 'Cheap to run' },
  Petrol: { Icon: Fuel, tile: 'bg-amber-50 hover:border-amber-300', badge: 'bg-amber-100 text-amber-700', note: 'Easy to refuel' },
  Diesel: { Icon: Droplets, tile: 'bg-sky-50 hover:border-sky-300', badge: 'bg-sky-100 text-sky-700', note: 'Great for hills' },
  Hybrid: { Icon: Leaf, tile: 'bg-teal-50 hover:border-teal-300', badge: 'bg-teal-100 text-teal-700', note: 'Best of both' },
}

const quickLinks = [
  { label: 'Electric cars', to: '/cars?fuel=Electric' },
  { label: 'SUVs', to: '/cars?body=SUV' },
  { label: 'Under 30 lakh', to: '/cars?price=under-30' },
  { label: '4WD', to: '/cars?drive=4WD' },
]

// Slugs to show in the "Popular brands" section on the home page (in exact order)
const popularBrandSlugs = ['toyota', 'kia', 'suzuki', 'tata']
const featuredBrands = ['volkswagen', 'kia', 'suzuki', 'tata']

const countBy = (key, value) => cars.filter((c) => c[key] === value).length
const countLabel = (n) => (n === 0 ? 'Coming soon' : `${n} ${n === 1 ? 'car' : 'cars'}`)

function SectionHeader({ title, subtitle, to }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {to && (
        <Link to={to} className="shrink-0 text-sm text-muted hover:text-ink">
          View all →
        </Link>
      )}
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/cars?q=${encodeURIComponent(q)}` : '/cars')
  }

  const featured = featuredBrands
    .map((brand) => cars.find((c) => c.brand === brand))
    .filter(Boolean)

  const popularBrands = popularBrandSlugs
    .map((slug) => brands.find((b) => b.slug === slug))
    .filter(Boolean)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 text-center md:pt-24">
          <p className="mb-4 text-sm uppercase tracking-widest text-muted">Cars in Nepal, simplified</p>
          <h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
            Find the car that <span className="text-accent">fits your life.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Explore electric, petrol and diesel cars from every major brand, with specs and prices in one place.
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-full border border-line bg-white p-2 shadow-sm"
          >
            <Search size={18} className="ml-3 shrink-0 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a car, e.g. Atto 3"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white transition hover:bg-accent"
            >
              Search
            </button>
          </form>

          {/* Quick links */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="text-muted">Popular:</span>
            {quickLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-full border border-line bg-white/70 px-3 py-1 text-muted transition hover:border-ink hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <p className="mt-10 text-sm text-muted">
            {cars.length} cars · {brands.length} brands · Prices in NPR
          </p>
        </div>
      </section>

      {/* Body type */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <SectionHeader title="Browse by body type" subtitle="Pick the shape that suits your roads and your family." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {bodyTypes.map((t) => (
            <Link
              key={t}
              to={`/cars?body=${t}`}
              className={`group rounded-2xl border border-line p-4 transition hover:-translate-y-1 hover:shadow-lg ${
                bodyStyles[t] || 'bg-white'
              }`}
            >
              <TypeImage
                type={t}
                className="aspect-[3/2] w-full transition duration-300 group-hover:scale-105"
              />
              <div className="mt-4 flex items-end justify-between px-1">
                <div>
                  <p className="font-medium">{t}</p>
                  <p className="text-xs text-muted">{countLabel(countBy('bodyType', t))}</p>
                </div>
                <ArrowRight size={16} className="text-muted transition group-hover:translate-x-1 group-hover:text-ink" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <SectionHeader title="Featured cars" to="/cars" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
        </div>
      </section>

      {/* Fuel */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <SectionHeader title="Browse by fuel" subtitle="Electric, petrol, diesel or hybrid." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fuels.map((f) => {
            const { Icon, tile, badge, note } = fuelStyles[f]
            return (
              <Link
                key={f}
                to={`/cars?fuel=${f}`}
                className={`group flex items-center gap-4 rounded-2xl border border-line p-5 transition hover:-translate-y-1 hover:shadow-lg ${tile}`}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${badge}`}>
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block font-medium">{f}</span>
                  <span className="block text-xs text-muted">
                    {note} · {countLabel(countBy('fuel', f))}
                  </span>
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Brands */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <SectionHeader title="Popular brands" to="/brands" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {popularBrands.map((b) => (
            <Link
              key={b.slug}
              to={`/brands/${b.slug}`}
              className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-ink hover:shadow-lg"
            >
              <BrandLogo brand={b} className="h-12 w-full max-w-[100px]" />
              <span className="text-sm text-muted">{b.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Compare banner */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight">Can’t decide between two cars?</h2>
            <p className="mx-auto mt-3 max-w-md text-stone-300">
              Put them side by side and compare price, range, power and more.
            </p>
            <Link
              to="/compare"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-accent hover:text-white"
            >
              <ArrowLeftRight size={16} /> Compare cars
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}