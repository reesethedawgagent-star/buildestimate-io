'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ConcreteCalculator() {
  const [shape, setShape] = useState('slab')
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [depth, setDepth] = useState('')
  const [diameter, setDiameter] = useState('')
  const [waste, setWaste] = useState('10')
  const [costPerCY, setCostPerCY] = useState('')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    let cubicFeet = 0
    const w = parseFloat(waste) / 100
    if (shape === 'slab' || shape === 'footing') {
      const l = parseFloat(length), wd = parseFloat(width), d = parseFloat(depth) / 12
      if (isNaN(l) || isNaN(wd) || isNaN(d)) return
      cubicFeet = l * wd * d
    } else if (shape === 'circular') {
      const r = parseFloat(diameter) / 2, d = parseFloat(depth) / 12
      if (isNaN(r) || isNaN(d)) return
      cubicFeet = Math.PI * r * r * d
    }
    const cubicYards = cubicFeet / 27
    const withWaste = cubicYards * (1 + w)
    const bags60 = Math.ceil(withWaste * 27 / 0.45)
    const bags80 = Math.ceil(withWaste * 27 / 0.6)
    const cost = costPerCY ? withWaste * parseFloat(costPerCY) : null
    setResult({ cubicFeet, cubicYards, withWaste, bags60, bags80, cost })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Concrete Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate cubic yards of concrete needed for slabs, footings, and columns. Includes waste factor and bag count.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div>
            <label className="calc-label">Shape</label>
            <select className="calc-input" value={shape} onChange={e => setShape(e.target.value)}>
              <option value="slab">Slab</option>
              <option value="footing">Footing / Wall</option>
              <option value="circular">Circular (Columns / Piers)</option>
            </select>
          </div>
          {shape !== 'circular' ? (
            <>
              <div><label className="calc-label">Length (ft)</label><input type="number" className="calc-input" value={length} onChange={e => setLength(e.target.value)} /></div>
              <div><label className="calc-label">Width (ft)</label><input type="number" className="calc-input" value={width} onChange={e => setWidth(e.target.value)} /></div>
              <div><label className="calc-label">Depth / Thickness (inches)</label><input type="number" className="calc-input" placeholder="e.g. 4" value={depth} onChange={e => setDepth(e.target.value)} /></div>
            </>
          ) : (
            <>
              <div><label className="calc-label">Diameter (ft)</label><input type="number" className="calc-input" value={diameter} onChange={e => setDiameter(e.target.value)} /></div>
              <div><label className="calc-label">Depth (inches)</label><input type="number" className="calc-input" value={depth} onChange={e => setDepth(e.target.value)} /></div>
            </>
          )}
          <div><label className="calc-label">Waste Factor (%)</label><input type="number" className="calc-input" value={waste} onChange={e => setWaste(e.target.value)} /></div>
          <div><label className="calc-label">Cost per Cubic Yard (optional)</label><input type="number" className="calc-input" placeholder="e.g. 150" value={costPerCY} onChange={e => setCostPerCY(e.target.value)} /></div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">{result.withWaste.toFixed(2)} CY</div><div className="result-label">Cubic Yards (with waste)</div></div>
              <div><div className="result-value">{result.cubicYards.toFixed(2)} CY</div><div className="result-label">Cubic Yards (exact)</div></div>
              <div><div className="result-value">{result.bags60}</div><div className="result-label">60lb Bags Needed</div></div>
              <div><div className="result-value">{result.bags80}</div><div className="result-label">80lb Bags Needed</div></div>
              {result.cost && <div className="col-span-2"><div className="result-value">${result.cost.toFixed(2)}</div><div className="result-label">Estimated Material Cost</div></div>}
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/material-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Material Cost</Link>
          <Link href="/construction-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Construction Cost</Link>
          <Link href="/flooring-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Flooring Calculator</Link>
        </div>
      </div>
    </div>
  )
}
