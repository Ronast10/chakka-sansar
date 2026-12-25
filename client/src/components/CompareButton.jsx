import { Check, Plus } from 'lucide-react'
import { useCompare } from '../context/CompareContext'

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
}

export default function CompareButton({ slug, size = 'sm', className = '' }) {
  const { has, toggle, isFull, max } = useCompare()
  const selected = has(slug)
  const blocked = !selected && isFull

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      disabled={blocked}
      title={blocked ? `You can compare up to ${max} cars` : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${sizes[size]} ${
        selected
          ? 'border-ink bg-ink text-white'
          : 'border-line bg-white/90 text-ink hover:border-ink'
      } ${className}`}
    >
      {selected ? <Check size={14} /> : <Plus size={14} />}
      {selected ? 'Added' : 'Compare'}
    </button>
  )
}