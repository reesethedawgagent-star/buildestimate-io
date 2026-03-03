'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function MarkupCalculator() {
  const [cost, setCost] = useState('')
  const [margin, setMargin] = useState('')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const c = parseFloat(cost)
    const m = parseFloat(margin) / 100
    if (isNaN(c) || isNaN(m) || m >= 1 || m < 0) return
    const sellingPrice = c / (1 - m)
    const markup = (m / (1 - m)) * 100
    const grossProfit = sellingPrice - c
    setResult({ sellingPrice, markup, grossProfit, cost: c })
  }

  const reset = () => { setCost(''); setMargin(''); setResult(null) }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Contractor Markup Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate your markup percentage and selling price instantly. Enter your job cost and desired profit margin to find the right price to charge clients.</p>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div>
            <label className="calc-label">Total Job Cost ($)</label>
            <input type="number" className="calc-input" placeholder="e.g. 5000" value={cost} onChange={e => setCost(e.target.value)} />
          </div>
          <div>
            <label className="calc-label">Desired Profit Margin (%)</label>
            <input type="number" className="calc-input" placeholder="e.g. 20" value={margin} onChange={e => setMargin(e.target.value)} />
            <p className="text-xs text-gray-400 mt-1">Typical contractor margins: 15–25%</p>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={reset}>Reset</button>
          </div>
        </div>

        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="result-value">${result.sellingPrice.toFixed(2)}</div>
                <div className="result-label">Selling Price (charge client)</div>
              </div>
              <div>
                <div className="result-value">{result.markup.toFixed(1)}%</div>
                <div className="result-label">Markup Percentage</div>
              </div>
              <div>
                <div className="result-value">${result.grossProfit.toFixed(2)}</div>
                <div className="result-label">Gross Profit</div>
              </div>
              <div>
                <div className="result-value">${result.cost.toFixed(2)}</div>
                <div className="result-label">Your Cost</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 prose text-sm text-gray-600">
        <h2 className="text-lg font-bold text-gray-800 mb-2">How to Use This Calculator</h2>
        <ol className="list-decimal list-inside space-y-1">
          <li>Enter your total job cost (materials + labor + subs)</li>
          <li>Enter your desired profit margin percentage</li>
          <li>Click Calculate to get your selling price and markup</li>
        </ol>
        <h2 className="text-lg font-bold text-gray-800 mt-4 mb-2">About Markup vs. Margin</h2>
        <p>Markup and margin are not the same thing. A 20% margin on a $5,000 job means you keep $1,000. The markup to achieve that is 25% — because markup is calculated on cost, while margin is calculated on revenue. This calculator handles the math so you don't lose money on every job.</p>
      </div>

      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price Calculator</Link>
          <Link href="/profit-margin-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Profit Margin Calculator</Link>
          <Link href="/overhead-profit-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Overhead & Profit Calculator</Link>
        </div>
      </div>
    </div>
  )
}
