'use client'

import { formatINRCompact, productPrice } from '@/lib/data'
import { useStore } from '@/lib/store'

export function InventorySummary() {
  const { products, rates } = useStore()

  const totalValue = products.reduce((sum, p) => sum + productPrice(p, rates).total * p.stock, 0)
  const units = products.reduce((sum, p) => sum + p.stock, 0)
  const goldGrams = products
    .filter((p) => p.metal === 'gold')
    .reduce((sum, p) => sum + p.weightGrams * p.stock, 0)
  const lowStock = products.filter((p) => p.stock < 8).length

  const stats = [
    { label: 'Inventory value', value: formatINRCompact(totalValue), hint: 'at today\u2019s rates incl. GST' },
    { label: 'Units in stock', value: units.toLocaleString('en-IN'), hint: `${products.length} products` },
    { label: 'Gold holding', value: `${(goldGrams / 1000).toFixed(2)} kg`, hint: 'across all purities' },
    { label: 'Low stock', value: String(lowStock), hint: 'products under 8 units' },
  ]

  return (
    <section aria-label="Inventory summary" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1 bg-card p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
          <p className="font-mono text-2xl font-bold tracking-tight text-foreground">{stat.value}</p>
          <p className="text-xs text-muted-foreground">{stat.hint}</p>
        </div>
      ))}
    </section>
  )
}
