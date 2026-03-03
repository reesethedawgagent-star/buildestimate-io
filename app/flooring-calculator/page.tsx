'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function FlooringCalculator() {
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [waste, setWaste] = useState('10')
  const [costPerSqft, setCostPerSqft] = useState('')
  const [sqftPerBox, setSqftPerBox] = useState('')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const l=parseFloat(length),w=parseFloat(width),wf=parseFloat(waste)/100
    if([l,w].some(isNaN)) return
    const sqft = l*w
    const withWaste = sqft*(1+wf)
    const cost = costPerSqft ? withWaste*parseFloat(costPerSqft) : null
    const boxes = sqftPerBox ? Math.ceil(withWaste/parseFloat(sqftPerBox)) : null
    setResult({ sqft, withWaste, cost, boxes })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Flooring Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate square footage, waste-adjusted totals, material cost, and box count for any flooring project.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Room Length (ft)</label><input type="number" className="calc-input" value={length} onChange={e => setLength(e.target.value)} /></div>
            <div><label className="calc-label">Room Width (ft)</label><input type="number" className="calc-input" value={width} onChange={e => setWidth(e.target.value)} /></div>
          </div>
          <div><label className="calc-label">Waste Factor (%)</label><input type="number" className="calc-input" value={waste} onChange={e => setWaste(e.target.value)} /></div>
          <div><label className="calc-label">Cost Per Sqft (optional)</label><input type="number" className="calc-input" placeholder="e.g. 3.50" value={costPerSqft} onChange={e => setCostPerSqft(e.target.value)} /></div>
          <div><label className="calc-label">Sqft Per Box (optional)</label><input type="number" className="calc-input" placeholder="e.g. 20" value={sqftPerBox} onChange={e => setSqftPerBox(e.target.value)} /></div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">{result.withWaste.toFixed(1)} sqft</div><div className="result-label">Sqft Needed (with waste)</div></div>
              <div><div className="result-value">{result.sqft.toFixed(1)} sqft</div><div className="result-label">Exact Square Footage</div></div>
              {result.boxes && <div><div className="result-value">{result.boxes} boxes</div><div className="result-label">Boxes Required</div></div>}
              {result.cost && <div><div className="result-value">${result.cost.toFixed(2)}</div><div className="result-label">Estimated Material Cost</div></div>}
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/drywall-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Drywall</Link>
          <Link href="/paint-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Paint</Link>
          <Link href="/material-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Material Cost</Link>
        </div>
      </div>
    </div>
  )
}
