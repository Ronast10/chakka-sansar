export default function CarThumb({ car, className = '' }) {
  const src = car.images?.[0]

  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-stone-100 px-1 text-center text-[10px] uppercase leading-tight tracking-wider text-muted ${className}`}
      >
        {car.name}
      </div>
    )
  }

  return <img src={src} alt={car.name} loading="lazy" className={`bg-stone-100 object-contain ${className}`} />
}