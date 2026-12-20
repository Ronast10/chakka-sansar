import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import CarCard from '../components/CarCard'
import { getBrand } from '../data/brands'
import { cars } from '../data/cars'

export default function BrandDetail() {
  const { slug } = useParams()
  const brand = getBrand(slug)

  if (!brand) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Brand not found</h1>
        <Link to="/brands" className="mt-6 inline-block text-sm underline">Back to brands</Link>
      </section>
    )
  }

  const brandCars = cars.filter((c) => c.brand === brand.slug)

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <Link to="/brands" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft size={16} /> All brands
      </Link>

      <div className="mt-8 flex items-center gap-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-2xl font-semibold">
          {brand.name[0]}
        </div>
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">{brand.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {brand.country} · Founded {brand.founded}
          </p>
        </div>
      </div>

      <p className="mt-6 max-w-2xl text-muted">{brand.about}</p>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">Models</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {brandCars.map((c) => (
          <CarCard key={c.id} car={c} />
        ))}
      </div>
      {brandCars.length === 0 && <p className="mt-8 text-muted">No models listed yet.</p>}
    </section>
  )
}