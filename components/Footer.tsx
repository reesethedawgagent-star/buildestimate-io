import Link from 'next/link'

const calculators = [
  { name: 'Markup Calculator', href: '/markup-calculator' },
  { name: 'Construction Cost', href: '/construction-cost-calculator' },
  { name: 'Material Cost', href: '/material-cost-calculator' },
  { name: 'Labor Cost', href: '/labor-cost-calculator' },
  { name: 'Concrete Calculator', href: '/concrete-calculator' },
  { name: 'Drywall Calculator', href: '/drywall-calculator' },
  { name: 'Roofing Calculator', href: '/roofing-calculator' },
  { name: 'Paint Calculator', href: '/paint-calculator' },
  { name: 'Flooring Calculator', href: '/flooring-calculator' },
  { name: 'Bid Price Calculator', href: '/bid-price-calculator' },
  { name: 'Overhead & Profit', href: '/overhead-profit-calculator' },
  { name: 'Change Order', href: '/change-order-calculator' },
  { name: 'Draw Schedule', href: '/draw-schedule-calculator' },
  { name: 'Subcontractor Markup', href: '/subcontractor-markup-calculator' },
  { name: 'Profit Margin', href: '/profit-margin-calculator' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">🏗️ BuildEstimate.io</h3>
            <p className="text-sm text-gray-400">Free, accurate calculators built for contractors, GCs, and tradespeople. No signup required.</p>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-white font-semibold mb-3">All Calculators</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {calculators.map((calc) => (
                <Link key={calc.href} href={calc.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {calc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} BuildEstimate.io — Free contractor calculators. No signup required.
        </div>
      </div>
    </footer>
  )
}
