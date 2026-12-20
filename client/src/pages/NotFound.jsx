import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32 text-center">
      <h1 className="text-6xl font-semibold tracking-tight">404</h1>
      <p className="mt-4 text-muted">This page took a wrong turn.</p>
      <Link to="/" className="mt-8 inline-block text-sm underline">Back home</Link>
    </section>
  )
}