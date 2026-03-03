'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function LaborCostCalculator() {
  const [workers, setWorkers] = useState('')
  const [rate, setRate] = useState('')
  const [hours, setHours] = useState('8')
  const [days, setDays] = useState('')
  const [burden, setBurden] = useState('30')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const w = parseFloat(workers), r = parseFloat(rate), h = parseFloat(hours), d = parseFloat(days), b = parseFloat(burden)/100
    if ([w,r,h,d].some(isNaN)) return
    const baseLabor = w * r * h * d
    const burdenedLabor = baseLabor * (1 + b)
    const perDay = w * r * h
    const burdenedPerDay = perDay * (1 + b)
    setResult({ baseLabor, burdenedLabor, perDay, burdenedPerDay, burdenAmount: baseLabor * b })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Labor Cost Estimator</h1>
      <p className="text-gray-600 mb-8">Calculate total labor cost for any crew size and job duration. Includes burden rate for taxes, insurance, and benefits.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div><label className="calc-label">Number of Workers</label><input type="number" className="calc-input" placeholder="e.g. 3" value={workers} onChange={e => setWorkers(e.target.value)} /></div>
          <div><label className="calc-label">Hourly Rate ($/hr)</label><input type="number" className="calc-input" placeholder="e.g. 35" value={rate} onChange={e => setRate(e.target.value)} /></div>
          <div><label className="calc-label">Hours Per Day</label><input type="number" className="calc-input" value={hours} onChange={e => setHours(e.target.value)} /></div>
          <div><label className="calc-label">Number of Days</label><input type="number" className="calc-input" placeholder="e.g. 5" value={days} onChange={e => setDays(e.target.value)} /></div>
          <div>
            <label className="calc-label">Burden Rate (%)</label>
            <input type="number" className="calc-input" value={burden} onChange={e => setBurden(e.target.value)} />
            <p className="text-xs text-gray-400 mt-1">Typical burden (FICA, workers comp, benefits): 25–40%</p>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">${result.burdenedLabor.toFixed(2)}</div><div className="result-label">Total Burdened Labor Cost</div></div>
              <div><div className="result-value">${result.baseLabor.toFixed(2)}</div><div className="result-label">Base Labor (no burden)</div></div>
              <div><div className="result-value">${result.burdenedPerDay.toFixed(2)}</div><div className="result-label">Burdened Cost Per Day</div></div>
              <div><div className="result-value">${result.burdenAmount.toFixed(2)}</div><div className="result-label">Burden Amount</div></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/material-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Material Cost</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/overhead-profit-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Overhead & Profit</Link>
        </div>
      </div>
    </div>
  )
}
