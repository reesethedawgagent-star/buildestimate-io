'use client'
import { useState } from 'react'
import Link from 'next/link'

interface LineItem { name: string; qty: string; unit: string; unitCost: string; waste: string }

export default function MaterialCostCalculator() {
  const [items, setItems] = useState<LineItem[]>([{ name:'', qty:'', unit:'sqft', unitCost:'', waste:'0' }])
  const [result, setResult] = useState<any>(null)

  const addItem = () => setItems([...items, { name:'', qty:'', unit:'sqft', unitCost:'', waste:'0' }])
  const updateItem = (i: number, field: keyof LineItem, val: string) => {
    const updated = [...items]; updated[i] = {...updated[i], [field]: val}; setItems(updated)
  }

  const calculate = () => {
    const rows = items.map(item => {
      const qty = parseFloat(item.qty) || 0
      const uc = parseFloat(item.unitCost) || 0
      const w = (parseFloat(item.waste) || 0) / 100
      const base = qty * uc
      const withWaste = base * (1 + w)
      return { name: item.name || 'Item', unit: item.unit, base, withWaste }
    })
    const totalBase = rows.reduce((sum, r) => sum + r.base, 0)
    const totalWithWaste = rows.reduce((sum, r) => sum + r.withWaste, 0)
    setResult({ rows, totalBase, totalWithWaste })
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Material Cost Calculator</h1>
      <p className="text-gray-600 mb-8">Price out materials with quantities, units, and waste factor. Add multiple line items for a full material takeoff.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className="grid grid-cols-5 gap-2 items-end">
              <div><label className="calc-label text-xs">Material</label><input className="calc-input" placeholder="e.g. Lumber" value={item.name} onChange={e => updateItem(i,'name',e.target.value)} /></div>
              <div><label className="calc-label text-xs">Qty</label><input type="number" className="calc-input" placeholder="100" value={item.qty} onChange={e => updateItem(i,'qty',e.target.value)} /></div>
              <div><label className="calc-label text-xs">Unit</label>
                <select className="calc-input" value={item.unit} onChange={e => updateItem(i,'unit',e.target.value)}>
                  <option value="sqft">sqft</option><option value="lf">lf</option><option value="ea">ea</option>
                  <option value="cy">cy</option><option value="ton">ton</option><option value="bag">bag</option>
                </select>
              </div>
              <div><label className="calc-label text-xs">Unit Cost $</label><input type="number" className="calc-input" placeholder="2.50" value={item.unitCost} onChange={e => updateItem(i,'unitCost',e.target.value)} /></div>
              <div><label className="calc-label text-xs">Waste %</label><input type="number" className="calc-input" placeholder="10" value={item.waste} onChange={e => updateItem(i,'waste',e.target.value)} /></div>
            </div>
          ))}
          <button className="text-sm text-accent font-semibold hover:underline" onClick={addItem}>+ Add Line Item</button>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="calc-btn" onClick={calculate}>Calculate Total</button>
          <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => { setItems([{ name:'', qty:'', unit:'sqft', unitCost:'', waste:'0' }]); setResult(null) }}>Reset</button>
        </div>
        {result && (
          <div className="result-card">
            <table className="w-full text-sm mb-4">
              <thead><tr className="border-b"><th className="text-left py-1">Material</th><th className="text-right py-1">Base Cost</th><th className="text-right py-1">With Waste</th></tr></thead>
              <tbody>{result.rows.map((r: any, i: number) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="py-1">{r.name}</td>
                  <td className="text-right">${r.base.toFixed(2)}</td>
                  <td className="text-right">${r.withWaste.toFixed(2)}</td>
                </tr>
              ))}</tbody>
            </table>
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div><div className="result-value">${result.totalBase.toFixed(2)}</div><div className="result-label">Total (no waste)</div></div>
              <div><div className="result-value">${result.totalWithWaste.toFixed(2)}</div><div className="result-label">Total (with waste)</div></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/labor-cost-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Labor Cost</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/concrete-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Concrete Calculator</Link>
        </div>
      </div>
    </div>
  )
}
