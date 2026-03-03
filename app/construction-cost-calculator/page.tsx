'use client'
import { useState } from 'react'
import Link from 'next/link'

const baseCosts: Record<string,{min:number,max:number}> = {
  basic: {min:100,max:150}, standard: {min:150,max:250}, premium: {min:250,max:500}
}
const locationFactors: Record<string,number> = { low:0.85, medium:1.0, high:1.3 }

export default function ConstructionCostCalculator() {
  const [sqft, setSqft] = useState('')
  const [type, setType] = useState('standard')
  const [location, setLocation] = useState('medium')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const s = parseFloat(sqft)
    if (isNaN(s) || s <= 0) return
    const base = baseCosts[type]
    const lf = locationFactors[location]
    const minCost = s * base.min * lf
    const maxCost = s * base.max * lf
    setResult({ minCost, maxCost, sqft: s, minPerSqft: base.min * lf, maxPerSqft: base.max * lf })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Construction Cost Calculator</h1>
      <p className="text-gray-600 mb-8">Get a preliminary cost estimate for your construction project based on square footage, build quality, and location.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div>
            <label className="calc-label">Square Footage</label>
            <input type="number" className="calc-input" placeholder="e.g. 2000" value={sqft} onChange={e => setSqft(e.target.value)} />
          </div>
          <div>
            <label className="calc-label">Construction Type</label>
            <select className="calc-input" value={type} onChange={e => setType(e.target.value)}>
              <option value="basic">Basic ($100–$150/sqft)</option>
              <option value="standard">Standard ($150–$250/sqft)</option>
              <option value="premium">Premium ($250–$500/sqft)</option>
            </select>
          </div>
          <div>
            <label className="calc-label">Cost Area</label>
            <select className="calc-input" value={location} onChange={e => setLocation(e.target.value)}>
              <option value="low">Low Cost Area (–15%)</option>
              <option value="medium">Medium Cost Area</option>
              <option value="high">High Cost Area (+30%, e.g. NYC, SF)</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => { setSqft(''); setResult(null) }}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="result-value">${result.minCost.toLocaleString('en-US',{maximumFractionDigits:0})}</div>
                <div className="result-label">Low Estimate</div>
              </div>
              <div>
                <div className="result-value">${result.maxCost.toLocaleString('en-US',{maximumFractionDigits:0})}</div>
                <div className="result-label">High Estimate</div>
              </div>
              <div>
                <div className="text-xl font-bold text-gray-700">${result.minPerSqft.toFixed(0)}–${result.maxPerSqft.toFixed(0)}/sqft</div>
                <div className="result-label">Cost Per Square Foot</div>
              </div>
              <div>
                <div className="text-xl font-bold text-gray-700">{result.sqft.toLocaleString()} sqft</div>
                <div className="result-label">Total Square Footage</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-4">Preliminary estimate only. Actual costs vary by contractor, materials, site conditions, and local market.</p>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/material-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Material Cost</Link>
          <Link href="/labor-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Labor Cost</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
        </div>
      </div>
    </div>
  )
}
