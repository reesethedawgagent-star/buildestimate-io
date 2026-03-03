import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight hover:opacity-90">
          🏗️ BuildEstimate.io
        </Link>
        <Link href="/" className="text-sm bg-white text-primary px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          All Calculators
        </Link>
      </div>
    </nav>
  )
}
