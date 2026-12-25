import { Fragment, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Plus, Search, Share2, X } from 'lucide-react'
import CarImage from '../components/CarImage'
import CarThumb from '../components/CarThumb'
import { cars, getCar, SITE_BRAND } from '../data/cars'
import { getBrand } from '../data/brands'
import { fuels } from '../data/filters'
import { useCompare } from '../context/CompareContext'
import { formatPrice } from '../utils/format'

// ---------- What the table shows ----------
// num + best: the best value in that row gets a green "Best" tag.
const priceRangeText = (c) => {
  const r = c.priceRange
  if (!r) return formatPrice(c.price)
  return r.min === r.max ? formatPrice(r.min) : `${formatPrice(r.min)} – ${formatPrice(r.max)}`
}

const sections = [
  {
    title: 'Overview',
    rows: [
      { label: 'Starting price', get: (c) => formatPrice(c.price), num: (c) => c.price, best: 'min' },
      { label: 'Price range', get: priceRangeText },
      { label: 'Body type', get: (c) => c.bodyType },
      { label: 'Fuel', get: (c) => c.fuel },
      { label: 'Drivetrain', get: (c) => c.drivetrain },
      { label: 'Seats', get: (c) => c.seats, num: (c) => c.seats, best: 'max' },
      { label: 'Distributor', get: (c) => c.distributor },
    ],
  },
  {
    title: 'Performance',
    rows: [
      { label: 'Engine / Battery', get: (c) => c.engine },
      { label: 'Power', get: (c) => c.power },
      { label: 'Torque', get: (c) => c.torque },
      { label: 'Transmission', get: (c) => c.transmission },
      { label: 'Range / Mileage', get: (c) => c.efficiency },
    ],
  },
  {
    title: 'Practicality',
    rows: [
      {
        label: 'Ground clearance',
        get: (c) => (c.groundClearanceMm ? `${c.groundClearanceMm} mm` : null),
        num: (c) => c.groundClearanceMm,
        best: 'max',
      },
      {
        label: 'Boot space',
        get: (c) => (c.bootSpaceL ? `${c.bootSpaceL} L` : null),
        num: (c) => c.bootSpaceL,
        best: 'max',
      },
      { label: 'Charging', get: (c) => c.charging },
      { label: 'Warranty', get: (c) => c.warranty },
    ],
  },
]

const presets = [
  { label: 'Electric SUVs', slugs: ['byd-atto-3', 'tata-nexon-ev', 'mg-s5-ev'] },
  { label: 'Compact SUVs', slugs: ['hyundai-creta', 'kia-seltos', 'volkswagen-taigun'] },
  { label: 'Affordable EVs', slugs: ['chery-q', 'byd-dolphin', 'dongfeng-nammi-vigo'] },
  { label: 'Tough 7-seaters', slugs: ['mahindra-scorpio-n', 'mahindra-xuv700', 'toyota-fortuner'] },
]

// Which columns hold the best value in a row? (empty if all tie or data is missing)
const bestIndexes = (row, list) => {
  if (!row.num || list.length < 2) return []
  const nums = list.map(row.num)
  if (nums.some((n) => typeof n !== 'number')) return []
  const target = row.best === 'min' ? Math.min(...nums) : Math.max(...nums)
  if (nums.every((n) => n === target)) return []
  return nums.map((n, i) => (n === target ? i : -1)).filter((i) => i !== -1)
}

const BestTag = () => (
  <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 align-middle text-[10px] font-medium uppercase tracking-wide text-emerald-700">
    Best
  </span>
)

// ---------- Car picker popup ----------
function CarPicker({ excluded, onPick, onClose }) {
  const [q, setQ] = useState('')
  const [fuel, setFuel] = useState('All')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const list = cars.filter(
    (c) =>
      !excluded.includes(c.slug) &&
      (fuel === 'All' || c.fuel === fuel) &&
      `${c.name} ${getBrand(c.brand)?.name ?? ''}`.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <div
      className="fixed inset-0 z-60 flex items-end justify-center bg-black/40 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Choose a car"
        className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-paper shadow-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-5">
          <h2 className="text-lg font-semibold tracking-tight">Choose a car</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white text-muted hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or brand"
              className="w-full rounded-full border border-line bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-ink"
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {['All', ...fuels].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFuel(f)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  fuel === f
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-white text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-3 overflow-y-auto px-3 pb-3">
          {list.map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => onPick(c.slug)}
                className="flex w-full items-center gap-4 rounded-xl p-2 text-left transition hover:bg-white"
              >
                <CarThumb car={c} className="h-14 w-20 shrink-0 rounded-lg" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{c.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {getBrand(c.brand)?.name} · {c.bodyType} · {c.fuel}
                  </span>
                </span>
                <span className="shrink-0 text-sm text-muted">{formatPrice(c.price)}</span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="px-4 py-10 text-center text-sm text-muted">No cars found.</li>}
        </ul>
      </div>
    </div>
  )
}

// ---------- The page ----------
export default function Compare() {
  const [params] = useSearchParams()
  const { slugs, setSlugs, add, remove, clear, max } = useCompare()
  const [pickerOpen, setPickerOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Open a shared link like /compare?cars=byd-atto-3,tata-nexon-ev
  useEffect(() => {
    const fromUrl = params.get('cars')
    if (fromUrl) setSlugs(fromUrl.split(','))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selected = slugs.map(getCar).filter(Boolean)

  const copyLink = async () => {
    const url = `${window.location.origin}/compare?cars=${slugs.join(',')}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Compare cars</h1>
          <p className="mt-2 text-muted">Pick up to {max} cars and see them side by side.</p>
        </div>

        {selected.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm transition hover:border-ink"
            >
              {copied ? <Check size={14} /> : <Share2 size={14} />}
              {copied ? 'Link copied' : 'Copy link'}
            </button>
            <button
              type="button"
              onClick={clear}
              className="rounded-full px-4 py-2 text-sm text-muted transition hover:text-ink"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Slots */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: max }).map((_, i) => {
          const car = selected[i]

          if (!car) {
            return (
              <button
                key={i}
                type="button"
                onClick={() => setPickerOpen(true)}
                className="flex min-h-18rem flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-stone-300 bg-white/60 text-muted transition hover:border-ink hover:text-ink"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white">
                  <Plus size={20} />
                </span>
                <span className="text-sm font-medium">Add a car</span>
                <span className="text-xs">
                  Car {i + 1} of {max}
                </span>
              </button>
            )
          }

          return (
            <div key={car.slug} className="relative overflow-hidden rounded-2xl border border-line bg-white">
              <button
                type="button"
                onClick={() => remove(car.slug)}
                aria-label={`Remove ${car.name}`}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white/90 text-muted transition hover:border-ink hover:text-ink"
              >
                <X size={16} />
              </button>
              <Link to={`/cars/${car.slug}`} className="block">
                <CarImage src={car.images[0]} alt={car.name} className="aspect-4/3 w-full" />
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-muted">{getBrand(car.brand)?.name}</p>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{car.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {car.bodyType} · {car.fuel} · {car.drivetrain}
                  </p>
                  <p className="mt-3 font-medium">{formatPrice(car.price)}</p>
                </div>
              </Link>
            </div>
          )
        })}
      </div>

      {/* Quick presets */}
      {selected.length < 2 && (
        <div className="mt-8">
          <p className="text-sm text-muted">
            {selected.length === 0 ? 'Not sure where to start? Try a popular match-up:' : 'Add one more car, or try a popular match-up:'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setSlugs(p.slugs)}
                className="rounded-full border border-line bg-white px-4 py-1.5 text-sm text-muted transition hover:border-ink hover:text-ink"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Comparison table */}
      {selected.length >= 2 && (
        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-560px table-fixed border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-32 bg-paper sm:w-44" />
                {selected.map((c) => (
                  <th key={c.slug} className="pb-4 pr-4 text-left align-bottom">
                    <p className="text-xs font-normal uppercase tracking-wider text-muted">
                      {getBrand(c.brand)?.name}
                    </p>
                    <Link to={`/cars/${c.slug}`} className="text-base font-semibold tracking-tight hover:text-accent">
                      {c.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {sections.map((section) => (
                <Fragment key={section.title}>
                  <tr>
                    <th
                      colSpan={selected.length + 1}
                      className="pb-2 pt-10 text-left text-xs font-medium uppercase tracking-wider text-muted"
                    >
                      {section.title}
                    </th>
                  </tr>

                  {section.rows.map((row) => {
                    const best = bestIndexes(row, selected)
                    return (
                      <tr key={row.label} className="border-t border-line">
                        <th
                          scope="row"
                          className="sticky left-0 z-10 bg-paper py-3 pr-4 text-left align-top font-normal text-muted"
                        >
                          {row.label}
                        </th>
                        {selected.map((c, i) => {
                          const v = row.get(c)
                          const unverified = typeof v === 'string' && /verify|confirm/i.test(v)
                          return (
                            <td
                              key={c.slug}
                              className={`py-3 pr-4 align-top ${
                                unverified ? 'italic text-muted' : best.includes(i) ? 'font-semibold text-emerald-700' : 'font-medium'
                              }`}
                            >
                              {v ?? '—'}
                              {best.includes(i) && <BestTag />}
                            </td>
                          )
                        })}
                      </tr>
                    )
                  })}
                </Fragment>
              ))}

              {/* Pros & cons */}
              <tr>
                <th
                  colSpan={selected.length + 1}
                  className="pb-2 pt-10 text-left text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Pros & cons
                </th>
              </tr>
              {[
                ['Pros', 'pros', 'bg-emerald-500'],
                ['Cons', 'cons', 'bg-red-400'],
              ].map(([label, key, dot]) => (
                <tr key={key} className="border-t border-line">
                  <th scope="row" className="sticky left-0 z-10 bg-paper py-3 pr-4 text-left align-top font-normal text-muted">
                    {label}
                  </th>
                  {selected.map((c) => (
                    <td key={c.slug} className="py-3 pr-4 align-top">
                      <ul className="space-y-1.5">
                        {(c[key] || []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
                            {item}
                          </li>
                        ))}
                        {!(c[key] || []).length && <li className="text-muted">—</li>}
                      </ul>
                    </td>
                  ))}
                </tr>
              ))}

              {/* Variants */}
              <tr>
                <th
                  colSpan={selected.length + 1}
                  className="pb-2 pt-10 text-left text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Variants
                </th>
              </tr>
              <tr className="border-t border-line">
                <th scope="row" className="sticky left-0 z-10 bg-paper py-3 pr-4 text-left align-top font-normal text-muted">
                  Trims & prices
                </th>
                {selected.map((c) => (
                  <td key={c.slug} className="py-3 pr-4 align-top">
                    <ul className="space-y-3">
                      {(c.variants || []).map((v) => (
                        <li key={v.name}>
                          <p className="font-medium">{v.name}</p>
                          <p className="text-xs text-muted">
                            {formatPrice(v.price)} · {v.range}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {selected.length >= 2 && (
        <p className="mt-10 text-xs text-muted">
          Prices are indicative and were last checked in {SITE_BRAND.lastVerified}. Always confirm final on-road
          quotes and specs with the distributor. Items in grey italics are still unconfirmed.
        </p>
      )}

      {selected.length === 1 && (
        <p className="mt-10 text-center text-sm text-muted">Add one more car to see the full comparison.</p>
      )}

      {pickerOpen && (
        <CarPicker
          excluded={slugs}
          onPick={(slug) => {
            add(slug)
            setPickerOpen(false)
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </section>
  )
}