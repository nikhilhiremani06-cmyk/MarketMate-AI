'use client'

import { CITY_PREMIUM, formatINR, ratePerGram } from '@/lib/data'
import { useStore } from '@/lib/store'

export function CityRates() {
  const { rates } = useStore()

  return (
    <section aria-labelledby="city-rates" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-col gap-1">
        <h2 id="city-rates" className="text-base font-semibold text-foreground">
          City-wise rates
        </h2>
        <p className="text-xs text-muted-foreground">Local premiums over the Mumbai benchmark</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b border-border text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <th scope="col" className="py-2 pr-3 font-semibold">City</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">24K / 10g</th>
              <th scope="col" className="px-3 py-2 text-right font-semibold">22K / 10g</th>
              <th scope="col" className="py-2 pl-3 text-right font-semibold">Silver / kg</th>
            </tr>
          </thead>
          <tbody>
            {CITY_PREMIUM.map((c) => {
              const g24 = rates.gold + c.gold
              const g22 = ratePerGram({ ...rates, gold: g24 }, 'gold', '22K') * 10
              return (
                <tr key={c.city} className="border-b border-border last:border-0">
                  <th scope="row" className="py-3 pr-3 text-left font-medium text-foreground">
                    {c.city}
                  </th>
                  <td className="px-3 py-3 text-right font-mono text-foreground">{formatINR(g24)}</td>
                  <td className="px-3 py-3 text-right font-mono text-muted-foreground">{formatINR(g22)}</td>
                  <td className="py-3 pl-3 text-right font-mono text-foreground">{formatINR(rates.silver + c.silver)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
