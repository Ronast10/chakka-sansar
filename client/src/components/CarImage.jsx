import { useState } from 'react'

export default function CarImage({ src, alt, label, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-stone-100 px-4 text-center text-xs uppercase tracking-widest text-muted ${className}`}
      >
        {label || alt}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`bg-stone-100 object-contain p-3 ${className}`}
    />
  )
}