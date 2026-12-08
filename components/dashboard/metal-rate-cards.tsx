'use client'

import { useMemo } from 'react'
import { Area, AreaChart, YAxis } from 'recharts'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { ChartContainer, type ChartConfig } from '@/components/ui/chart'
import {
  buildHistory,
  formatINR,
  pctChange,
  ratePerGram,
  METAL_LABEL,
  METAL_UNIT,
  type HistoryPoint,
  type Rates,
} from '@/lib/data'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const sparkConfig = {
  gold: { label: 'Gold', color: 'var(--chart-1)' },
  silver: { label: 'Silver', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function MetalRateCards() {
  const { rates } = useStore()
  const history = useMemo(() => buildHistory(rates.gold, rates.silver, 30), [rates.gold, rates.silver])

  return (
    <section aria-label="Today's metal rates" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <BigMetalCard metal="gold" history={history} rates={rates} />
      <BigMetalCard metal="silver" history={history} rates={rates} />
      <SmallRateCard
        title="Gold 22K"
        unit="per 10g · Hallmarked"
        value={ratePerGram(rates, 'gold', '22K') * 10}
        change={pctChange(rates.gold, rates.previous.gold)}
      />
      <SmallRateCard
        title={METAL_LABEL.platinum}
        unit={`per ${METAL_UNIT.platinum}`}
        value={rates.platinum}
        change={pctChange(rates.platinum, rates.previous.platinum)}
      />
    </section>
  )
}

function BigMetalCard({
  metal,
  history,
  rates,
}: {
  metal: 'gold' | 'silver'
  history: HistoryPoint[]
  rates: Rates
}) {
    const change = pctChange(rates[metal], rates.previous[metal])
    const diff = rates[metal] - rates.previous[metal]
    const up = change >= 0
    return (
      <article className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className={cn('size-2.5 rounded-full', metal === 'gold' ? 'bg-gold' : 'bg-silver')} aria-hidden="true" />
              {METAL_LABEL[metal]}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">per {METAL_UNIT[metal]}</p>
          </div>
          <span
            className={cn(
              'flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs font-semibold',
              up ? 'bg-primary/15 text-positive' : 'bg-destructive/15 text-destructive',
            )}
          >
            {up ? <TrendingUp className="size-3" aria-hidden="true" /> : <TrendingDown className="size-3" aria-hidden="true" />}
            {up ? '+' : ''}
            {change.toFixed(2)}%
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-mono text-3xl font-bold tracking-tight text-foreground">{formatINR(rates[metal])}</p>
          <p className="text-xs text-muted-foreground">
            {up ? '+' : '−'}
            {formatINR(Math.abs(diff))} since previous close
          </p>
        </div>
        <ChartContainer config={sparkConfig} className="-mx-5 -mb-5 h-16 w-[calc(100%+2.5rem)]" aria-hidden="true">
          <AreaChart data={history} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={`spark-${metal}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={`var(--color-${metal})`} stopOpacity={0.35} />
                <stop offset="100%" stopColor={`var(--color-${metal})`} stopOpacity={0} />
              </linearGradient>
            </defs>
            <YAxis hide domain={['dataMin', 'dataMax']} />
            <Area
              dataKey={metal}
              type="monotone"
              stroke={`var(--color-${metal})`}
              strokeWidth={2}
              fill={`url(#spark-${metal})`}
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
      </article>
    )
}

function SmallRateCard({ title, unit, value, change }: { title: string; unit: string; value: number; change: number }) {
  const up = change >= 0
  return (
    <article className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{unit}</p>
      </div>
      <div className="flex items-end justify-between gap-2">
        <p className="font-mono text-2xl font-bold tracking-tight text-foreground">{formatINR(value)}</p>
        <span className={cn('font-mono text-xs font-semibold', up ? 'text-positive' : 'text-destructive')}>
          {up ? '+' : ''}
          {change.toFixed(2)}%
        </span>
      </div>
    </article>
  )
}
