'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function SubcontractorMarkupCalculator() {
  const [subBid, setSubBid] = useState('')
  const [ohMarkup, setOhMarkup] = useState('10')
  const [profitMarkup, setProfitMarkup] = useState('10')
  const [bondInsurance, setBondInsurance] = useState('2')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const sb = parseFloat(subBid)
    if(isNaN(sb)) return
    const oh = parseFloat(ohMarkup)/100, pr = parseFloat(profitMarkup)/100, bi = parseFloat(bondInsurance)/100
    const overheadAmt = sb * oh
    const bondAmt = sb * bi
    const subtotal = sb + overheadAmt + bondAmt
    const profitAmt = subtotal * pr
    const gcPrice = subtotal + profitAmt
    const totalMarkupPct = ((gcPrice - sb) / sb) * 100
    setResult({ sb, overheadAmt, bondAmt, profitAmt, gcPrice, totalMarkupPct })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Subcontractor Markup Calculator</h1>
      <p className="text-gray-600 mb-8">Calculate the GC price to owner for subcontractor work, including overhead, profit, and bond/insurance add-ons.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div><label className="calc-label">Subcontractor Bid ($)</label><input type="number" className="calc-input" placeholder="e.g. 25000" value={subBid} onChange={e => setSubBid(e.target.value)} /></div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="calc-label">GC Overhead (%)</label><input type="number" className="calc-input" value={ohMarkup} onChange={e => setOhMarkup(e.target.value)} /></div>
            <div><label className="calc-label">GC Profit (%)</label><input type="number" className="calc-input" value={profitMarkup} onChange={e => setProfitMarkup(e.target.value)} /></div>
            <div><label className="calc-label">Bond/Insurance (%)</label><input type="number" className="calc-input" value={bondInsurance} onChange={e => setBondInsurance(e.target.value)} /></div>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="text-center mb-4"><div className="text-4xl font-bold text-primary">${result.gcPrice.toFixed(2)}</div><div className="text-gray-600">GC Price to Owner</div></div>
            <div className="space-y-2 text-sm">
              {[['Sub Bid', result.sb],['Overhead', result.overheadAmt],['Bond/Insurance', result.bondAmt],['GC Profit', result.profitAmt]].map(([l,v]) => (
                <div key={l as string} className="flex justify-between border-b py-1"><span className="text-gray-600">{l}</span><span className="font-semibold">${(v as number).toFixed(2)}</span></div>
              ))}
              <div className="flex justify-between pt-1"><span className="text-gray-600 font-semibold">Total Markup</span><span className="font-bold text-primary">{result.totalMarkupPct.toFixed(1)}%</span></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/markup-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Markup Calculator</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/change-order-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Change Order</Link>
        </div>
      </div>
    </div>
  )
}
