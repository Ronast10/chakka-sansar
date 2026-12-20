import { useState } from 'react'

// Finds logos in src/assets/brands, in any format: png, jpg, jpeg, webp, avif, svg
const logos = import.meta.glob('/src/assets/brands/*.{png,jpg,jpeg,webp,avif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const findLogo = (slug) => {
  const match = Object.entries(logos).find(
    ([path]) =>
      path
        .split('/')
        .pop()
        .replace(/\.[^.]+$/, '')
        .toLowerCase() === slug
  )
  return match ? match[1] : null
}

export default function BrandLogo({ brand, className = '' }) {
  const [failed, setFailed] = useState(false)
  const src = findLogo(brand.slug)

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-stone-100 px-3 text-center text-sm font-semibold tracking-tight ${className}`}
      >
        {brand.name}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`${brand.name} logo`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  )
}