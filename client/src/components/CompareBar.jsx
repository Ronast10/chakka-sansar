import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import CarThumb from './CarThumb'
import { getCar } from '../data/cars'
import { useCompare } from '../context/CompareContext'

export default function CompareBar() {
  const { slugs, remove, clear, max } = useCompare()
  const { pathname } = useLocation()
  const selected = slugs.map(getCar).filter(Boolean)

  if (selected.length === 0 || pathname === '/compare') return null

  return (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-xl">
        <div className="flex flex-1 items-center gap-3 overflow-x-auto py-1 pl-1">
          {selected.map((c) => (
            <div key={c.slug} className="relative shrink-0">
              <CarThumb car={c} className="h-12 w-16 rounded-lg" />
              <button
                type="button"
                onClick={() => remove(c.slug)}
                aria-label={`Remove ${c.name}`}
                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white"
              >
                <X size={12} />
              </button>
            </div>
          ))}
          {Array.from({ length: max - selected.length }).map((_, i) => (
            <div key={i} className="h-12 w-16 shrink-0 rounded-lg border border-dashed border-stone-300" />
          ))}
        </div>

        <button type="button" onClick={clear} className="hidden text-xs text-muted hover:text-ink sm:block">
          Clear
        </button>

        <Link
          to="/compare"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent"
        >
          Compare ({selected.length}) <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}