import { Link } from 'react-router-dom'

export default function VehicleCard({ vehicle }) {
  const { id, name, brand, type, price, fuel, engine, mileage } = vehicle

  return (
    <Link to={`/vehicles/${id}`} className="block">
      <article className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
        {/* Image placeholder: replace with a real <img> later */}
        <div className="mb-4 flex aspect-[4/3] items-center justify-center rounded-xl bg-stone-100 text-xs uppercase tracking-widest text-muted">
          {type}
        </div>

        <p className="text-xs uppercase tracking-wider text-muted">{brand}</p>
        <h3 className="mt-1 text-lg font-semibold tracking-tight">{name}</h3>
        <p className="mt-1 text-sm text-muted">
          {fuel} · {engine} · {mileage}
        </p>

        <p className="mt-4 font-medium">Rs. {price.toLocaleString('en-IN')}</p>
      </article>
    </Link>
  )
}