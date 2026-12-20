import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { brands } from '../data/brands'
import { cars } from '../data/cars'

export default function Brands() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Brands</h1>
      <p className="mt-2 text-muted">Explore cars by manufacturer.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {brands.map((b) => {
          const count = cars.filter((c) => c.brand === b.slug).length
          return (
            <Link
              key={b.slug}
              to={`/brands/${b.slug}`}
              className="group rounded-2xl border border-line bg-white p-6 transition hover:border-ink"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-lg font-semibold">
                {b.name[0]}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{b.name}</h3>
              <p className="mt-1 text-sm text-muted">
                {b.country} · {count} {count === 1 ? 'model' : 'models'}
              </p>
              <ArrowRight size={16} className="mt-4 text-muted transition group-hover:translate-x-1" />
            </Link>
          )
        })}
      </div>
    </section>
  )
}