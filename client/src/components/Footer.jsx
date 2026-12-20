export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Chakka Sansar. All rights reserved.</p>
        <p>Cars, bikes and scooters. One place.</p>
      </div>
    </footer>
  )
}