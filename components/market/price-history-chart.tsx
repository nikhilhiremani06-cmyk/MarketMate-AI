'use client'

import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { buildHistory, formatINR, formatINRCompact, pctChange } from '@/lib/data'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const RANGES = [
  { key: '1M', days: 30, step: 1 },
  { key: '3M', days: 90, step: 2 },
  { key: '6M', days: 180, step: 3 },
  { key: '1Y', days: 365, step: 5 },
] as const

type RangeKey = (typeof RANGES)[number]['key']
type MetalKey = 'gold' | 'silver'

const config = {
  gold: { label: 'Gold (₹/10g)', color: 'var(--chart-1)' },
  silver: { label: 'Silver (₹/kg)', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function PriceHistoryChart() {
  const { rates } = useStore()
  const [range, setRange] = useState<RangeKey>('6M')
  const [metal, setMetal] = useState<MetalKey>('gold')

  const full = useMemo(() => buildHistory(rates.gold, rates.silver, 365), [rates.gold, rates.silver])
  const { days, step } = RANGES.find((r) => r.key === range)!
  const data = useMemo(() => {
    const slice = full.slice(-days)
    return slice.filter((_, i) => i % step === 0 || i === slice.length - 1)
  }, [full, days, step])

  const first = data[0]?.[metal] ?? 0
  const last = data[data.length - 1]?.[metal] ?? 0
  const high = Math.max(...data.map((d) => d[metal]))
  const low = Math.min(...data.map((d) => d[metal]))
  const change = pctChange(last, first)

  return (
    <section aria-labelledby="price-history" className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-1">
          <h2 id="price-history" className="text-base font-semibold text-foreground">
            {metal === 'gold' ? 'Gold 24K' : 'Silver 999'} price trend — India
          </h2>
          <p className="text-sm text-muted-foreground">
            <span className="font-mono text-2xl font-bold tracking-tight text-foreground">{formatINR(last)}</span>{' '}
            <span className={cn('font-mono font-semibold', change >= 0 ? 'text-positive' : 'text-destructive')}>
              {change >= 0 ? '+' : ''}
              {change.toFixed(2)}%
            </span>{' '}
            over {range}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Segmented
            label="Metal"
            value={metal}
            onChange={(v) => setMetal(v as MetalKey)}
            options={[
              { value: 'gold', label: 'Gold' },
              { value: 'silver', label: 'Silver' },
            ]}
          />
          <Segmented
            label="Time range"
            value={range}
            onChange={(v) => setRange(v as RangeKey)}
            options={RANGES.map((r) => ({ value: r.key, label: r.key }))}
          />
        </div>
      </div>

      <ChartContainer config={config} className="aspect-auto h-72 w-full">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id="history-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={`var(--color-${metal})`} stopOpacity={0.3} />
              <stop offset="100%" stopColor={`var(--color-${metal})`} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            minTickGap={40}
            tickFormatter={(d: string) =>
              new Date(d).toLocaleDateString('en-IN', days > 90 ? { month: 'short' } : { day: '2-digit', month: 'short' })
            }
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={72}
            domain={['auto', 'auto']}
            tickFormatter={(v: number) => formatINRCompact(v)}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(_, payload) =>
                  payload?.[0]?.payload?.date
                    ? new Date(payload[0].payload.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
                    : ''
                }
                formatter={(value) => (
                  <span className="font-mono font-semibold text-foreground">{formatINR(Number(value))}</span>
                )}
              />
            }
          />
          <Area
            dataKey={metal}
            type="monotone"
            stroke={`var(--color-${metal})`}
            strokeWidth={2}
            fill="url(#history-fill)"
          />
        </AreaChart>
      </ChartContainer>

      <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
        {[
          { label: `${range} high`, value: formatINR(high) },
          { label: `${range} low`, value: formatINR(low) },
          { label: 'Spread', value: formatINR(high - low) },
        ].map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5 bg-card px-4 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</dt>
            <dd className="font-mono text-sm font-semibold text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-lg border border-border bg-background p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'rounded-md px-3 py-1 font-mono text-xs font-semibold transition-colors',
            value === o.value ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
