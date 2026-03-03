'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ChangeOrderCalculator() {
  const [addlMaterials, setAddlMaterials] = useState('')
  const [addlHours, setAddlHours] = useState('')
  const [laborRate, setLaborRate] = useState('')
  const [ohMarkup, setOhMarkup] = useState('15')
  const [profitMarkup, setProfitMarkup] = useState('10')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const m=parseFloat(addlMaterials)||0, h=parseFloat(addlHours)||0, r=parseFloat(laborRate)||0
    const oh=parseFloat(ohMarkup)/100, pr=parseFloat(profitMarkup)/100
    const laborCost = h * r
    const directCosts = m + laborCost
    const overheadAmt = directCosts * oh
    const subtotal = directCosts + overheadAmt
    const profitAmt = subtotal * pr
    const total = subtotal + profitAmt
    setResult({ m, laborCost, directCosts, overheadAmt, profitAmt, total })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Change Order Calculator</h1>
      <p className="text-gray-600 mb-8">Price change orders accurately with overhead and profit markups. Never leave money on the table for extra work.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div><label className="calc-label">Additional Materials ($)</label><input type="number" className="calc-input" placeholder="0" value={addlMaterials} onChange={e => setAddlMaterials(e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Additional Labor Hours</label><input type="number" className="calc-input" placeholder="0" value={addlHours} onChange={e => setAddlHours(e.target.value)} /></div>
            <div><label className="calc-label">Labor Rate ($/hr)</label><input type="number" className="calc-input" placeholder="0" value={laborRate} onChange={e => setLaborRate(e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Overhead Markup (%)</label><input type="number" className="calc-input" value={ohMarkup} onChange={e => setOhMarkup(e.target.value)} /></div>
            <div><label className="calc-label">Profit Markup (%)</label><input type="number" className="calc-input" value={profitMarkup} onChange={e => setProfitMarkup(e.target.value)} /></div>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate Change Order</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="text-center mb-4"><div className="text-4xl font-bold text-primary">${result.total.toFixed(2)}</div><div className="text-gray-600">Total Change Order Amount</div></div>
            <div className="space-y-2 text-sm">
              {[['Materials', result.m],['Labor', result.laborCost],['Direct Costs', result.directCosts],['Overhead', result.overheadAmt],['Profit', result.profitAmt]].map(([label,val]) => (
                <div key={label as string} className="flex justify-between border-b py-1"><span className="text-gray-600">{label}</span><span className="font-semibold">${(val as number).toFixed(2)}</span></div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/markup-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Markup Calculator</Link>
          <Link href="/labor-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Labor Cost</Link>
        </div>
      </div>
    </div>
  )
}
