'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function BidPriceCalculator() {
  const [materials, setMaterials] = useState('')
  const [labor, setLabor] = useState('')
  const [subs, setSubs] = useState('')
  const [equipment, setEquipment] = useState('')
  const [overhead, setOverhead] = useState('15')
  const [profit, setProfit] = useState('10')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const m=parseFloat(materials)||0, l=parseFloat(labor)||0, s=parseFloat(subs)||0, e=parseFloat(equipment)||0
    const oh=parseFloat(overhead)/100, pr=parseFloat(profit)/100
    const directCosts = m+l+s+e
    const overheadAmt = directCosts * oh
    const subtotal = directCosts + overheadAmt
    const profitAmt = subtotal / (1 - pr) - subtotal
    const totalBid = subtotal + profitAmt
    const markup = ((totalBid - directCosts) / directCosts) * 100
    setResult({ directCosts, overheadAmt, profitAmt, totalBid, markup, m, l, s, e })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Bid Price Calculator</h1>
      <p className="text-gray-600 mb-8">Build a complete contractor bid with materials, labor, subcontractors, equipment, overhead, and profit.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Materials ($)</label><input type="number" className="calc-input" placeholder="0" value={materials} onChange={e => setMaterials(e.target.value)} /></div>
            <div><label className="calc-label">Labor ($)</label><input type="number" className="calc-input" placeholder="0" value={labor} onChange={e => setLabor(e.target.value)} /></div>
            <div><label className="calc-label">Subcontractors ($)</label><input type="number" className="calc-input" placeholder="0" value={subs} onChange={e => setSubs(e.target.value)} /></div>
            <div><label className="calc-label">Equipment Rental ($)</label><input type="number" className="calc-input" placeholder="0" value={equipment} onChange={e => setEquipment(e.target.value)} /></div>
            <div><label className="calc-label">Overhead (%)</label><input type="number" className="calc-input" value={overhead} onChange={e => setOverhead(e.target.value)} /></div>
            <div><label className="calc-label">Profit Margin (%)</label><input type="number" className="calc-input" value={profit} onChange={e => setProfit(e.target.value)} /></div>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate Bid</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-primary">${result.totalBid.toFixed(2)}</div>
              <div className="text-gray-600">Total Bid Price</div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between border-b py-1"><span className="text-gray-600">Direct Costs</span><span className="font-semibold">${result.directCosts.toFixed(2)}</span></div>
              <div className="flex justify-between border-b py-1"><span className="text-gray-600">Overhead</span><span className="font-semibold">${result.overheadAmt.toFixed(2)}</span></div>
              <div className="flex justify-between border-b py-1"><span className="text-gray-600">Profit</span><span className="font-semibold">${result.profitAmt.toFixed(2)}</span></div>
              <div className="flex justify-between border-b py-1"><span className="text-gray-600">Total Markup</span><span className="font-semibold">{result.markup.toFixed(1)}%</span></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/markup-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Markup Calculator</Link>
          <Link href="/profit-margin-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Profit Margin</Link>
          <Link href="/overhead-profit-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Overhead & Profit</Link>
        </div>
      </div>
    </div>
  )
}
