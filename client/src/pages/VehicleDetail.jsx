import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { vehicles } from '../data/vehicles'

export default function VehicleDetail() {
  const { id } = useParams()
  const vehicle = vehicles.find((v) => v.id === Number(id))

  if (!vehicle) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Vehicle not found</h1>
        <Link to="/vehicles" className="mt-6 inline-block text-sm underline">
          Back to vehicles
        </Link>
      </section>
    )
  }

  const { name, brand, type, price, fuel, engine, mileage } = vehicle

  const specs = [
    { label: 'Type', value: type },
    { label: 'Fuel', value: fuel },
    { label: 'Engine / Battery', value: engine },
    { label: 'Mileage / Range', value: mileage },
  ]

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <Link
        to="/vehicles"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft size={16} /> Back to vehicles
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        {/* Image placeholder */}
        <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-stone-100 text-xs uppercase tracking-widest text-muted">
          {type}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm uppercase tracking-wider text-muted">{brand}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{name}</h1>
          <p className="mt-4 text-2xl font-medium">Rs. {price.toLocaleString('en-IN')}</p>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {specs.map((s) => (
              <div key={s.label} className="flex justify-between py-4 text-sm">
                <dt className="text-muted">{s.label}</dt>
                <dd className="font-medium capitalize">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}