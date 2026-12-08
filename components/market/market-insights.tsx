'use client'

import { useMemo } from 'react'
import { buildHistory, formatINR, pctChange, productPrice } from '@/lib/data'
import { useStore } from '@/lib/store'

export function MarketInsights() {
  const { rates, products } = useStore()
  const history = useMemo(() => buildHistory(rates.gold, rates.silver, 365), [rates.gold, rates.silver])

  const ratio = rates.gold / 10 / (rates.silver / 1000)
  const goldYoY = pctChange(rates.gold, history[0].gold)
  const silverYoY = pctChange(rates.silver, history[0].silver)
  const monthAgo = history[history.length - 31]
  const goldMoM = pctChange(rates.gold, monthAgo.gold)

  const valueByMetal = products.reduce(
    (acc, p) => {
      acc[p.metal] += productPrice(p, rates).total * p.stock
      return acc
    },
    { gold: 0, silver: 0, platinum: 0 },
  )
  const total = valueByMetal.gold + valueByMetal.silver + valueByMetal.platinum || 1

  const insights = [
    {
      title: 'Gold–silver ratio',
      value: ratio.toFixed(1),
      body:
        ratio > 80
          ? 'Silver is cheap relative to gold. Historically a good time to build silver stock.'
          : 'Ratio is near its long-run range. Keep your metal mix balanced.',
    },
    {
      title: 'Gold, 1 year',
      value: `${goldYoY >= 0 ? '+' : ''}${goldYoY.toFixed(1)}%`,
      body: `Up ${goldMoM.toFixed(1)}% in the last 30 days. Review making charges on high-value pieces before the wedding season.`,
    },
    {
      title: 'Silver, 1 year',
      value: `${silverYoY >= 0 ? '+' : ''}${silverYoY.toFixed(1)}%`,
      body: 'More volatile than gold. Quote silver utensils and bars with same-day validity.',
    },
  ]

  return (
    <section aria-labelledby="insights" className="flex flex-col gap-4">
      <h2 id="insights" className="text-base font-semibold text-foreground">
        Insights
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {insights.map((i) => (
          <article key={i.title} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{i.title}</p>
            <p className="font-mono text-2xl font-bold tracking-tight text-primary">{i.value}</p>
            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{i.body}</p>
          </article>
        ))}
      </div>

      <article className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-semibold text-foreground">Inventory exposure by metal</p>
          <p className="font-mono text-xs text-muted-foreground">{formatINR(total)}</p>
        </div>
        <div className="flex h-3 overflow-hidden rounded-full bg-secondary" role="img" aria-label="Share of inventory value by metal">
          <div className="bg-gold" style={{ width: `${(valueByMetal.gold / total) * 100}%` }} />
          <div className="bg-silver" style={{ width: `${(valueByMetal.silver / total) * 100}%` }} />
          <div className="bg-chart-4" style={{ width: `${(valueByMetal.platinum / total) * 100}%` }} />
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-foreground">
          {(['gold', 'silver', 'platinum'] as const).map((m) => (
            <li key={m} className="capitalize">
              {m} <span className="font-mono font-semibold text-foreground">{((valueByMetal[m] / total) * 100).toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}
