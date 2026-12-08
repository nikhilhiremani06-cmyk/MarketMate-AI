'use client'

import { formatINR, pctChange, METAL_LABEL, type Metal } from '@/lib/data'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const METALS: Metal[] = ['gold', 'silver', 'platinum']

export function RateTicker() {
  const { rates } = useStore()
  const updated = new Date(rates.updatedAt).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })

  return (
    <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
      <ul className="flex min-w-0 items-center gap-5 overflow-x-auto" aria-label="Current market rates">
        {METALS.map((metal) => {
          const change = pctChange(rates[metal], rates.previous[metal])
          return (
            <li key={metal} className="flex shrink-0 items-baseline gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                {METAL_LABEL[metal]}
              </span>
              <span className="font-mono text-sm font-semibold text-foreground">{formatINR(rates[metal])}</span>
              <span className={cn('font-mono text-xs font-medium', change >= 0 ? 'text-positive' : 'text-destructive')}>
                {change >= 0 ? '+' : ''}
                {change.toFixed(2)}%
              </span>
            </li>
          )
        })}
      </ul>
      <p className="hidden shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:flex">
        <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />
        IST {updated}
      </p>
    </div>
  )
}
