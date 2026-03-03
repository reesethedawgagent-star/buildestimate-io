'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function DrawScheduleCalculator() {
  const [projectValue, setProjectValue] = useState('')
  const [numDraws, setNumDraws] = useState('5')
  const [scheduleType, setScheduleType] = useState('equal')
  const [retainage, setRetainage] = useState('10')
  const [customPcts, setCustomPcts] = useState<string[]>(['20','20','20','20','20'])
  const [result, setResult] = useState<any>(null)

  const updatePct = (i: number, val: string) => {
    const updated = [...customPcts]; updated[i] = val; setCustomPcts(updated)
  }

  const calculate = () => {
    const pv = parseFloat(projectValue), n = parseInt(numDraws), r = parseFloat(retainage)/100
    if(isNaN(pv)) return
    const retainageAmt = pv * r
    const netValue = pv - retainageAmt
    let draws: {label:string,amount:number,cumulative:number}[] = []
    let running = 0

    if(scheduleType === 'equal') {
      const drawAmt = netValue / n
      for(let i=0;i<n;i++) {
        running += drawAmt
        draws.push({ label:`Draw ${i+1}`, amount:drawAmt, cumulative:running })
      }
    } else {
      const milestones = ['Mobilization','Foundation','Framing','Rough-in','Substantial Completion','Final']
      for(let i=0;i<n;i++) {
        const pct = (parseFloat(customPcts[i])||0)/100
        const amt = netValue * pct
        running += amt
        draws.push({ label:milestones[i]||`Draw ${i+1}`, amount:amt, cumulative:running })
      }
    }
    draws.push({ label:'Retainage Release', amount:retainageAmt, cumulative:pv })
    setResult({ draws, projectValue:pv, retainageAmt, netValue })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-primary mb-2">Draw Schedule Calculator</h1>
      <p className="text-gray-600 mb-8">Build a construction draw schedule with equal draws or milestone-based percentages. Includes retainage calculation.</p>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          <div><label className="calc-label">Total Contract Value ($)</label><input type="number" className="calc-input" placeholder="e.g. 250000" value={projectValue} onChange={e => setProjectValue(e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="calc-label">Number of Draws</label>
              <select className="calc-input" value={numDraws} onChange={e => setNumDraws(e.target.value)}>
                {[2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div><label className="calc-label">Retainage (%)</label><input type="number" className="calc-input" value={retainage} onChange={e => setRetainage(e.target.value)} /></div>
          </div>
          <div><label className="calc-label">Schedule Type</label>
            <select className="calc-input" value={scheduleType} onChange={e => setScheduleType(e.target.value)}>
              <option value="equal">Equal Draws</option>
              <option value="milestone">Milestone-Based</option>
            </select>
          </div>
          {scheduleType === 'milestone' && (
            <div className="space-y-2">
              <p className="text-xs text-gray-500">Enter % for each milestone (should total 100%)</p>
              {Array.from({length:parseInt(numDraws)}).map((_,i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 w-32">Draw {i+1}</span>
                  <input type="number" className="calc-input w-24" value={customPcts[i]||''} onChange={e => updatePct(i,e.target.value)} />
                  <span className="text-sm text-gray-400">%</span>
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-3">
            <button className="calc-btn" onClick={calculate}>Generate Schedule</button>
            <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm" onClick={() => setResult(null)}>Reset</button>
          </div>
        </div>
        {result && (
          <div className="result-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b"><th className="text-left py-2">Milestone</th><th className="text-right py-2">Draw Amount</th><th className="text-right py-2">Cumulative</th></tr></thead>
                <tbody>{result.draws.map((d: any, i: number) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2">{d.label}</td>
                    <td className="text-right font-semibold">${d.amount.toLocaleString('en-US',{maximumFractionDigits:0})}</td>
                    <td className="text-right text-gray-600">${d.cumulative.toLocaleString('en-US',{maximumFractionDigits:0})}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-8">
              <div><div className="result-value">${result.retainageAmt.toLocaleString('en-US',{maximumFractionDigits:0})}</div><div className="result-label">Retainage Withheld</div></div>
              <div><div className="result-value">${result.netValue.toLocaleString('en-US',{maximumFractionDigits:0})}</div><div className="result-label">Net Contract (ex. retainage)</div></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold text-gray-700 mb-3">Related Calculators</p>
        <div className="flex flex-wrap gap-2">
          <Link href="/bid-price-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Bid Price</Link>
          <Link href="/change-order-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Change Order</Link>
          <Link href="/profit-margin-calculator" className="text-sm bg-green-50 text-primary px-3 py-1 rounded-full hover:bg-green-100">Profit Margin</Link>
        </div>
      </div>
    </div>
  )
}
