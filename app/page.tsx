import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Contractor Calculators | BuildEstimate.io',
  description: 'Free calculators for contractors and builders. Markup, material cost, labor, concrete, roofing, drywall, and more. Fast. Free. No signup.',
}

const calculators = [
  {
    name: 'Markup Calculator',
    href: '/markup-calculator',
    icon: '💰',
    desc: 'Calculate your markup percentage and selling price from cost and desired margin.',
  },
  {
    name: 'Construction Cost Estimator',
    href: '/construction-cost-calculator',
    icon: '🏠',
    desc: 'Estimate total construction costs by square footage, type, and location.',
  },
  {
    name: 'Material Cost Calculator',
    href: '/material-cost-calculator',
    icon: '🧱',
    desc: 'Price out materials with quantities, units, waste factor, and totals.',
  },
  {
    name: 'Labor Cost Estimator',
    href: '/labor-cost-calculator',
    icon: '👷',
    desc: 'Calculate total labor cost with burden rate for any crew size and duration.',
  },
  {
    name: 'Concrete Calculator',
    href: '/concrete-calculator',
    icon: '🪣',
    desc: 'Find cubic yards, bags of concrete needed for slabs, footings, and columns.',
  },
  {
    name: 'Drywall Calculator',
    href: '/drywall-calculator',
    icon: '📐',
    desc: 'Calculate sheets of drywall needed for any room with door and window deductions.',
  },
  {
    name: 'Roofing Calculator',
    href: '/roofing-calculator',
    icon: '🏚️',
    desc: 'Calculate roofing squares, shingle bundles, and total cost by pitch and size.',
  },
  {
    name: 'Paint Calculator',
    href: '/paint-calculator',
    icon: '🎨',
    desc: 'Calculate gallons of paint needed for any room, any number of coats.',
  },
  {
    name: 'Flooring Calculator',
    href: '/flooring-calculator',
    icon: '🟫',
    desc: 'Get square footage, waste-adjusted totals, and material cost for flooring.',
  },
  {
    name: 'Bid Price Calculator',
    href: '/bid-price-calculator',
    icon: '📋',
    desc: 'Build a complete bid with materials, labor, subs, overhead, and profit.',
  },
  {
    name: 'Overhead & Profit Calculator',
    href: '/overhead-profit-calculator',
    icon: '📊',
    desc: 'Find required markup to cover overhead and hit your profit target.',
  },
  {
    name: 'Change Order Calculator',
    href: '/change-order-calculator',
    icon: '🔄',
    desc: 'Price change orders accurately with overhead and profit markups.',
  },
  {
    name: 'Draw Schedule Calculator',
    href: '/draw-schedule-calculator',
    icon: '📅',
    desc: 'Build a construction draw schedule with equal draws or custom milestones.',
  },
  {
    name: 'Subcontractor Markup Calculator',
    href: '/subcontractor-markup-calculator',
    icon: '🤝',
    desc: 'Calculate GC markup on subcontractor bids including overhead and profit.',
  },
  {
    name: 'Profit Margin Calculator',
    href: '/profit-margin-calculator',
    icon: '✅',
    desc: 'Instantly see if a job is profitable and calculate gross margin percentage.',
  },
]

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Free Calculators for Contractors & Builders
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Fast, accurate tools used by contractors, GCs, and tradespeople. No signup, no paywall, no BS.
        </p>
      </div>

      {/* Calculator Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {calculators.map((calc) => (
          <Link
            key={calc.href}
            href={calc.href}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-accent transition-all duration-200 group"
          >
            <div className="text-3xl mb-3">{calc.icon}</div>
            <h2 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
              {calc.name}
            </h2>
            <p className="text-sm text-gray-500">{calc.desc}</p>
          </Link>
        ))}
      </div>

      {/* Trust bar */}
      <div className="mt-16 bg-primary text-white rounded-2xl p-8 text-center">
        <p className="text-lg font-semibold">Built for the field. Not the boardroom.</p>
        <p className="text-green-200 mt-2">All calculators are free forever. No account needed. Works on any device.</p>
      </div>
    </div>
  )
}
