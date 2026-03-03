'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function OverheadProfitCalculator() {
  const [monthlyOverhead, setMonthlyOverhead] = useState('')
  const [jobsPerMonth, setJobsPerMonth] = useState('')
  const [avgJobSize, setAvgJobSize] = useState('')
  const [targetProfit, setTargetProfit] = useState('15')
  const [result, setResult] = useState<any>(null)

  const calculate = () => {
    const oh=parseFloat(monthlyOverhead), jobs=parseFloat(jobsPerMonth), js=parseFloat(avgJobSize), tp=parseFloat(targetProfit)/100
    if([oh,jobs,js].some(isNaN)) return
    const overheadPerJob = oh / jobs
    const overheadPct = (overheadPerJob / js) * 100
    const requiredMarkup = ((overheadPct/100 + tp) / (1 - tp)) * 100
    const breakEvenRevenue = oh / (overheadPct/100)
    const annualRevenue = breakEvenRevenue * 12 / (1 - tp)
    setResult({ overheadPerJob, overheadPct, requiredMarkup, breakEvenRevenue, annualRevenue })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Overhead & Profit Calculator</h1>
      <p className="text-gray-600 mb-8">Find the markup percentage you need to cover your overhead costs and hit your profit target on every job.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div><label className="calc-label">Monthly Overhead Costs ($)</label><input type="number" className="calc-input" placeholder="e.g. 8000" value={monthlyOverhead} onChange={e => setMonthlyOverhead(e.target.value)} /></div>
          <div><label className="calc-label">Jobs Per Month</label><input type="number" className="calc-input" placeholder="e.g. 4" value={jobsPerMonth} onChange={e => setJobsPerMonth(e.target.value)} /></div>
          <div><label className="calc-label">Average Job Size ($)</label><input type="number" className="calc-input" placeholder="e.g. 15000" value={avgJobSize} onChange={e => setAvgJobSize(e.target.value)} /></div>
          <div><label className="calc-label">Target Net Profit (%)</label><input type="number" className="calc-input" value={targetProfit} onChange={e => setTargetProfit(e.target.value)} /></div>
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Calculate</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="grid grid-cols-2 gap-6">
              <div><div className="result-value">{result.requiredMarkup.toFixed(1)}%</div><div className="result-label">Required Markup on Job Costs</div></div>
              <div><div className="result-value">${result.overheadPerJob.toFixed(0)}</div><div className="result-label">Overhead Per Job</div></div>
              <div><div className="result-value">{result.overheadPct.toFixed(1)}%</div><div className="result-label">Overhead as % of Job Size</div></div>
              <div><div className="result-value">${(result.annualRevenue/1000).toFixed(0)}K</div><div className="result-label">Annual Revenue Needed</div></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/markup-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Markup Calculator</Link>
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/profit-margin-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Profit Margin</Link>
        </div>
      </div>
    </div>
  )
}
