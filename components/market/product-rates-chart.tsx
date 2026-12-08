'use client'

import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { formatINR, formatINRCompact, productPrice } from '@/lib/data'
import { useStore } from '@/lib/store'

const config = {
  price: { label: 'Price today', color: 'var(--chart-1)' },
} satisfies ChartConfig

const METAL_COLOR = {
  gold: 'var(--chart-1)',
  silver: 'var(--chart-2)',
  platinum: 'var(--chart-4)',
}

export function ProductRatesChart() {
  const { products, rates } = useStore()
  const data = products
    .map((p) => ({ name: p.name, metal: p.metal, price: Math.round(productPrice(p, rates).total) }))
    .sort((a, b) => b.price - a.price)

  return (
    <section aria-labelledby="product-rates" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-col gap-1">
        <h2 id="product-rates" className="text-base font-semibold text-foreground">
          Product rates at today&apos;s market
        </h2>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span>Unit selling price incl. making & GST</span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-gold" aria-hidden="true" /> Gold
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-silver" aria-hidden="true" /> Silver
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-chart-4" aria-hidden="true" /> Platinum
          </span>
        </p>
      </div>
      <ChartContainer config={config} className="aspect-auto w-full" style={{ height: Math.max(220, data.length * 40) }}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid horizontal={false} strokeDasharray="3 3" />
          <XAxis type="number" tickLine={false} axisLine={false} tickFormatter={(v: number) => formatINRCompact(v)} />
          <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={150} />
          <ChartTooltip
            cursor={{ fill: 'var(--accent)' }}
            content={
              <ChartTooltipContent
                hideIndicator
                formatter={(value) => <span className="font-mono font-semibold text-foreground">{formatINR(Number(value))}</span>}
              />
            }
          />
          <Bar dataKey="price" radius={[0, 6, 6, 0]} barSize={18}>
            {data.map((d) => (
              <Cell key={d.name} fill={METAL_COLOR[d.metal]} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </section>
  )
}
