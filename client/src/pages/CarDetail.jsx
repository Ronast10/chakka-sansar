import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import CarImage from '../components/CarImage'
import CarCard from '../components/CarCard'
import CompareButton from '../components/CompareButton'
import { cars, getCar } from '../data/cars'
import { getBrand } from '../data/brands'
import { formatPrice, formatFullPrice } from '../utils/format'

const MIN_SLOTS = 3

export default function CarDetail() {
  const { slug } = useParams()
  const car = getCar(slug)

  // The chosen photo is tied to a car, so it resets automatically when the car changes
  const [selection, setSelection] = useState({ slug, index: 0 })
  const active = selection.slug === slug ? selection.index : 0
  const setActive = (index) => setSelection({ slug, index })

  if (!car) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-32 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Car not found</h1>
        <Link to="/cars" className="mt-6 inline-block text-sm underline">Back to cars</Link>
      </section>
    )
  }

  const brand = getBrand(car.brand)
  const isEv = car.fuel === 'Electric'
  const moreFromBrand = cars.filter((c) => c.brand === car.brand && c.id !== car.id).slice(0, 4)

  // Always show at least 3 slots. Empty slots show "BYD 1", "BYD 2", "BYD 3"...
  const total = Math.max(MIN_SLOTS, car.images.length)
  const slots = Array.from({ length: total }, (_, i) => ({
    src: car.images[i] || null,
    label: `${brand?.name} ${i + 1}`,
  }))

  const stats = [
    { label: isEv ? 'Range' : 'Mileage', value: car.efficiency },
    { label: 'Power', value: car.power },
    { label: 'Seats', value: car.seats },
    { label: 'Drivetrain', value: car.drivetrain },
  ]

  const sections = [
    {
      title: 'Overview',
      rows: [
        ['Body type', car.bodyType],
        ['Fuel', car.fuel],
        ['Drivetrain', car.drivetrain],
        ['Seats', car.seats],
      ],
    },
    {
      title: 'Performance',
      rows: [
        [isEv ? 'Battery' : 'Engine', car.engine],
        ['Power', car.power],
        ['Torque', car.torque],
        ['Transmission', car.transmission],
        [isEv ? 'Range' : 'Mileage', car.efficiency],
      ],
    },
  ]

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <Link to="/cars" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft size={16} /> Back to cars
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        {/* Gallery: big image + 3 clickable slots */}
        <div>
          <CarImage
            key={`${slug}-${active}`}
            src={slots[active].src}
            alt={car.name}
            label={slots[active].label}
            className="aspect-4/3 w-full rounded-2xl"
          />

          <div className="mt-4 grid grid-cols-3 gap-3">
            {slots.map((slot, i) => (
              <button
                key={`${slug}-${i}`}
                onClick={() => setActive(i)}
                className={`overflow-hidden rounded-xl border-2 transition ${
                  active === i ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <CarImage
                  src={slot.src}
                  alt={`${car.name} photo ${i + 1}`}
                  label={slot.label}
                  className="aspect-4/3 w-full rounded-lg"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <Link
            to={`/brands/${car.brand}`}
            className="text-sm uppercase tracking-wider text-muted hover:text-ink"
          >
            {brand?.name}
          </Link>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{car.name}</h1>
          <p className="mt-4 text-3xl font-medium">{formatPrice(car.price)}</p>
          <p className="mt-1 text-sm text-muted">{formatFullPrice(car.price)} (Ex-Showroom Nepal)</p>
          <CompareButton slug={car.slug} size="md" className="mt-6" />

          <p className="mt-6 text-muted">{car.description}</p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-line bg-white p-4">
                <p className="text-xs uppercase tracking-wider text-muted">{s.label}</p>
                <p className="mt-1 font-medium">{s.value}</p>
              </div>
            ))}
          </div>

          <ul className="mt-8 space-y-2 text-sm">
            {car.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Full specs */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Specifications</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {sections.map((s) => (
            <div key={s.title}>
              <h3 className="mb-2 text-sm font-medium uppercase tracking-wider text-muted">{s.title}</h3>
              <dl className="divide-y divide-line border-y border-line">
                {s.rows.map(([label, value]) => (
                  <div key={label} className="flex justify-between py-3 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>

      {/* More from brand */}
      {moreFromBrand.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">More from {brand?.name}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {moreFromBrand.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}