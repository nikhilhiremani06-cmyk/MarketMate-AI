'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { formatINR, productPrice } from '@/lib/data'
import { useStore } from '@/lib/store'
import { MetalDot } from '@/components/products/metal-dot'

export function TopProducts() {
  const { products, rates } = useStore()
  const ranked = [...products]
    .map((p) => ({ product: p, value: productPrice(p, rates).total * p.stock }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
  const max = ranked[0]?.value ?? 1

  return (
    <section aria-labelledby="top-products" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 id="top-products" className="text-base font-semibold text-foreground">
          Top products by stock value
        </h2>
        <Link href="/products" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
          All products <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
      <ul className="flex flex-col gap-4">
        {ranked.map(({ product, value }) => (
          <li key={product.id} className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <MetalDot metal={product.metal} />
                <span className="truncate font-medium text-foreground">{product.name}</span>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{product.purity}</span>
              </span>
              <span className="shrink-0 font-mono text-sm font-semibold text-foreground">{formatINR(value)}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary" style={{ width: `${(value / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
