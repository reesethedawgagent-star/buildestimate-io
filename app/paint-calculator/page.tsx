'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function PaintCalculator() {
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('9')
  const [doors, setDoors] = useState('1')
  const [windows, setWindows] = useState('2')
  const [coats, setCoats] = useState('2')
  const [coverage, setCoverage] = useState('350')
  const [pricePerGallon, setPricePerGallon] = useState('')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const l=parseFloat(length),w=parseFloat(width),h=parseFloat(height)
    const d=parseInt(doors),win=parseInt(windows),c=parseInt(coats),cov=parseFloat(coverage)
    if([l,w,h,cov].some(isNaN)) return
    const wallArea = 2*(l+w)*h - d*21 - win*15
    const gallonsPerCoat = wallArea / cov
    const totalGallons = Math.ceil(gallonsPerCoat * c)
    const cost = pricePerGallon ? totalGallons * parseFloat(pricePerGallon) : null
    setResult({ wallArea, gallonsPerCoat, totalGallons, cost })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Paint Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate how many gallons of paint you need for any room based on dimensions, coats, and coverage rate.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Room Length (ft)</label><input type="number" className="calc-input" value={length} onChange={e => setLength(e.target.value)} /></div>
            <div><label className="calc-label">Room Width (ft)</label><input type="number" className="calc-input" value={width} onChange={e => setWidth(e.target.value)} /></div>
          </div>
          <div><label className="calc-label">Ceiling Height (ft)</label><input type="number" className="calc-input" value={height} onChange={e => setHeight(e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Number of Doors</label><input type="number" className="calc-input" value={doors} onChange={e => setDoors(e.target.value)} /></div>
            <div><label className="calc-label">Number of Windows</label><input type="number" className="calc-input" value={windows} onChange={e => setWindows(e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Number of Coats</label><input type="number" className="calc-input" value={coats} onChange={e => setCoats(e.target.value)} /></div>
            <div><label className="calc-label">Coverage (sqft/gallon)</label><input type="number" className="calc-input" value={coverage} onChange={e => setCoverage(e.target.value)} /></div>
          </div>
          <div><label className="calc-label">Price Per Gallon (optional)</label><input type="number" className="calc-input" placeholder="e.g. 45" value={pricePerGallon} onChange={e => setPricePerGallon(e.target.value)} /></div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">{result.totalGallons} gal</div><div className="result-label">Total Gallons Needed</div></div>
              <div><div className="result-value">{result.gallonsPerCoat.toFixed(1)} gal</div><div className="result-label">Gallons Per Coat</div></div>
              <div><div className="result-value">{result.wallArea.toFixed(0)} sqft</div><div className="result-label">Paintable Area</div></div>
              {result.cost && <div><div className="result-value">${result.cost.toFixed(2)}</div><div className="result-label">Estimated Paint Cost</div></div>}
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/drywall-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Drywall Calculator</Link>
          <Link href="/flooring-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Flooring Calculator</Link>
          <Link href="/material-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Material Cost</Link>
        </div>
      </div>
    </div>
  )
}
