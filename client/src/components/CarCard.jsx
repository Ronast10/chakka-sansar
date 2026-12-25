import { Link } from 'react-router-dom'
import CarImage from './CarImage'
import CompareButton from './CompareButton'
import { getBrand } from '../data/brands'
import { formatPrice } from '../utils/format'

export default function CarCard({ car }) {
  const brand = getBrand(car.brand)

  return (
    <div className="group relative transition hover:-translate-y-1">
      <Link to={`/cars/${car.slug}`} className="block">
        <article className="overflow-hidden rounded-2xl border border-line bg-white transition group-hover:shadow-lg">
          <CarImage src={car.images[0]} alt={car.name} className="aspect-4/3 w-full" />

          <div className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted">{brand?.name}</p>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs ${
                  car.fuel === 'Electric' ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-muted'
                }`}
              >
                {car.fuel}
              </span>
            </div>

            <h3 className="mt-2 text-lg font-semibold tracking-tight">{car.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {car.bodyType} · {car.drivetrain} · {car.seats} seats
            </p>

            <p className="mt-4 font-medium">{formatPrice(car.price)}</p>
          </div>
        </article>
      </Link>

      <CompareButton slug={car.slug} className="absolute left-3 top-3 z-10" />
    </div>
  )
}