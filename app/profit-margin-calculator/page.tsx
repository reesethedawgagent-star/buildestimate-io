'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ProfitMarginCalculator() {
  const [contractValue, setContractValue] = useState('')
  const [materials, setMaterials] = useState('')
  const [labor, setLabor] = useState('')
  const [subs, setSubs] = useState('')
  const [equipment, setEquipment] = useState('')
  const [overhead, setOverhead] = useState('')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const cv = parseFloat(contractValue)
    if(isNaN(cv)) return
    const totalCost = (parseFloat(materials)||0) + (parseFloat(labor)||0) + (parseFloat(subs)||0) + (parseFloat(equipment)||0) + (parseFloat(overhead)||0)
    const grossProfit = cv - totalCost
    const grossMargin = (grossProfit / cv) * 100
    const markup = totalCost > 0 ? ((cv - totalCost) / totalCost) * 100 : 0
    const profitable = grossProfit > 0
    setResult({ cv, totalCost, grossProfit, grossMargin, markup, profitable })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Profit Margin Calculator</h1>
      <p className="text-gray-600 mb-8">Instantly see if a job is profitable. Enter your contract value and costs to calculate gross margin, markup, and net profit.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div><label className="calc-label">Contract Value / Revenue ($)</label><input type="number" className="calc-input" placeholder="e.g. 50000" value={contractValue} onChange={e => setContractValue(e.target.value)} /></div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Job Costs</p>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Materials ($)</label><input type="number" className="calc-input" placeholder="0" value={materials} onChange={e => setMaterials(e.target.value)} /></div>
            <div><label className="calc-label">Labor ($)</label><input type="number" className="calc-input" placeholder="0" value={labor} onChange={e => setLabor(e.target.value)} /></div>
            <div><label className="calc-label">Subcontractors ($)</label><input type="number" className="calc-input" placeholder="0" value={subs} onChange={e => setSubs(e.target.value)} /></div>
            <div><label className="calc-label">Equipment ($)</label><input type="number" className="calc-input" placeholder="0" value={equipment} onChange={e => setEquipment(e.target.value)} /></div>
            <div><label className="calc-label">Overhead ($)</label><input type="number" className="calc-input" placeholder="0" value={overhead} onChange={e => setOverhead(e.target.value)} /></div>
          </div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate Margin</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className={`rounded-xl p-6 mt-6 border ${result.profitable ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold mb-1 ${result.profitable ? 'text-green-700' : 'text-red-600'}`}>
                {result.profitable ? '✅ Profitable Job' : '❌ Unprofitable — Review Costs'}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">{result.grossMargin.toFixed(1)}%</div><div className="result-label">Gross Margin</div></div>
              <div><div className="result-value">${result.grossProfit.toFixed(2)}</div><div className="result-label">Gross Profit</div></div>
              <div><div className="result-value">{result.markup.toFixed(1)}%</div><div className="result-label">Markup on Costs</div></div>
              <div><div className="result-value">${result.totalCost.toFixed(2)}</div><div className="result-label">Total Job Cost</div></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/markup-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Markup Calculator</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/overhead-profit-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Overhead & Profit</Link>
        </div>
      </div>
    </div>
  )
}
