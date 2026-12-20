import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

// Finds images in src/assets/types, in any format: png, jpg, jpeg, webp, avif, gif, svg
const images = import.meta.glob('/src/assets/types/*.{png,jpg,jpeg,webp,avif,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const findImage = (type) => {
  const match = Object.entries(images).find(
    ([path]) =>
      path
        .split('/')
        .pop()
        .replace(/\.[^.]+$/, '')
        .toLowerCase() === type.toLowerCase()
  )
  return match ? match[1] : null
}

export default function TypeImage({ type, className = '' }) {
  const [failed, setFailed] = useState(false)
  const src = findImage(type)

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-stone-300 bg-white/60 text-xs uppercase tracking-widest text-muted ${className}`}
      >
        <ImageIcon size={20} strokeWidth={1.5} />
        {type} image
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`${type} car`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  )
}