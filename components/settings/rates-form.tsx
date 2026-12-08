'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { formatINR, METAL_LABEL, METAL_UNIT, type Metal } from '@/lib/data'
import { useStore } from '@/lib/store'

const METALS: Metal[] = ['gold', 'silver', 'platinum']

const LIMITS: Record<Metal, [number, number]> = {
  gold: [10000, 1000000],
  silver: [10000, 2000000],
  platinum: [5000, 500000],
}

export function RatesForm() {
  const { rates, updateRates, role } = useStore()
  const [values, setValues] = useState({ gold: rates.gold, silver: rates.silver, platinum: rates.platinum })
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  if (role !== 'admin') {
    return (
      <p className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
        Rates can only be edited by the admin.{' '}
        <Link href="/" className="font-medium text-primary underline underline-offset-4">
          Sign in
        </Link>
      </p>
    )
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    for (const metal of METALS) {
      const [min, max] = LIMITS[metal]
      const v = values[metal]
      if (!Number.isFinite(v) || v < min || v > max) {
        setError(`${METAL_LABEL[metal]} rate must be between ${formatINR(min)} and ${formatINR(max)}.`)
        return
      }
    }
    setError(null)
    updateRates(values)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-5 md:p-6" noValidate>
      <div className="grid gap-5 md:grid-cols-3">
        {METALS.map((metal) => (
          <div key={metal} className="flex flex-col gap-2">
            <Label htmlFor={`rate-${metal}`} className="flex flex-col items-start gap-0.5">
              <span className="text-sm font-semibold text-foreground">{METAL_LABEL[metal]}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">₹ per {METAL_UNIT[metal]}</span>
            </Label>
            <Input
              id={`rate-${metal}`}
              type="number"
              inputMode="numeric"
              value={values[metal]}
              onChange={(e) => setValues((v) => ({ ...v, [metal]: Number(e.target.value) }))}
              className="h-12 font-mono text-lg font-semibold"
            />
            <p className="text-xs text-muted-foreground">Current: {formatINR(rates[metal])}</p>
          </div>
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          22K and 18K gold, 925 silver and all product prices are derived from these benchmarks.
        </p>
        <Button type="submit" size="lg" className="h-10 font-semibold" aria-live="polite">
          {saved ? (
            <>
              <Check data-icon="inline-start" aria-hidden="true" />
              Rates updated
            </>
          ) : (
            'Publish rates'
          )}
        </Button>
      </div>
    </form>
  )
}
