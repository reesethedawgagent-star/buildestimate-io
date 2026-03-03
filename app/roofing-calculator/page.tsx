'use client'
import { useState } from 'react'
import Link from 'next/link'

const pitchFactors: Record<string,number> = { flat:1.0, '4:12':1.054, '6:12':1.118, '8:12':1.202, '10:12':1.302, '12:12':1.414 }

export default function RoofingCalculator() {
  const [roofLength, setRoofLength] = useState('')
  const [roofWidth, setRoofWidth] = useState('')
  const [pitch, setPitch] = useState('6:12')
  const [tearOff, setTearOff] = useState('0')
  const [costPerSquare, setCostPerSquare] = useState('')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const l=parseFloat(roofLength),w=parseFloat(roofWidth)
    if([l,w].some(isNaN)) return
    const pf = pitchFactors[pitch]
    const sqft = l * w * pf * 2
    const squares = sqft / 100
    const bundles = Math.ceil(squares * 3 * 1.1)
    const cost = costPerSquare ? squares * parseFloat(costPerSquare) : null
    setResult({ sqft, squares, bundles, cost, tearOff: parseInt(tearOff) })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Roofing Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate roofing squares, shingle bundles, and total cost by roof dimensions and pitch.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Roof Length (ft)</label><input type="number" className="calc-input" value={roofLength} onChange={e => setRoofLength(e.target.value)} /></div>
            <div><label className="calc-label">Roof Width (ft)</label><input type="number" className="calc-input" value={roofWidth} onChange={e => setRoofWidth(e.target.value)} /></div>
          </div>
          <div><label className="calc-label">Roof Pitch</label>
            <select className="calc-input" value={pitch} onChange={e => setPitch(e.target.value)}>
              {Object.keys(pitchFactors).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div><label className="calc-label">Layers to Tear Off</label>
            <select className="calc-input" value={tearOff} onChange={e => setTearOff(e.target.value)}>
              <option value="0">0 — New construction</option>
              <option value="1">1 layer</option>
              <option value="2">2 layers</option>
            </select>
          </div>
          <div><label className="calc-label">Cost Per Square (optional)</label><input type="number" className="calc-input" placeholder="e.g. 350" value={costPerSquare} onChange={e => setCostPerSquare(e.target.value)} /></div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">{result.squares.toFixed(1)}</div><div className="result-label">Roofing Squares</div></div>
              <div><div className="result-value">{result.bundles}</div><div className="result-label">Shingle Bundles (+ 10% waste)</div></div>
              <div><div className="result-value">{result.sqft.toFixed(0)} sqft</div><div className="result-label">Total Roof Area</div></div>
              {result.cost && <div><div className="result-value">${result.cost.toFixed(2)}</div><div className="result-label">Estimated Cost</div></div>}
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/material-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Material Cost</Link>
          <Link href="/construction-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Construction Cost</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
        </div>
      </div>
    </div>
  )
}
