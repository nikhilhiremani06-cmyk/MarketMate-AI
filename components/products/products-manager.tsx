'use client'

import { useState } from 'react'
import { Pencil, Plus, Search, Star, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageHeader } from '@/components/app/page-header'
import { MetalDot } from '@/components/products/metal-dot'
import { ProductDialog } from '@/components/products/product-dialog'
import { formatINR, productPrice, METAL_LABEL, type Metal, type Product } from '@/lib/data'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const FILTERS: { value: Metal | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'gold', label: 'Gold' },
  { value: 'silver', label: 'Silver' },
  { value: 'platinum', label: 'Platinum' },
]

export function ProductsManager() {
  const { products, rates, role, deleteProduct, toggleFavourite } = useStore()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Metal | 'all'>('all')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const isAdmin = role === 'admin'

  const q = query.trim().toLowerCase()
  const visible = products.filter(
    (p) =>
      (filter === 'all' || p.metal === filter) &&
      (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)),
  )

  function openNew() {
    setEditing(null)
    setDialogOpen(true)
  }

  function openEdit(product: Product) {
    setEditing(product)
    setDialogOpen(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Inventory"
        title="My Products"
        description="Every price is calculated live from today's rate × purity × weight, plus making charge and 3% GST."
        action={
          isAdmin && (
            <Button onClick={openNew} size="lg" className="h-10 font-semibold">
              <Plus data-icon="inline-start" aria-hidden="true" />
              Add product
            </Button>
          )
        }
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-1 rounded-lg border border-border bg-card p-1" role="group" aria-label="Filter by metal">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                filter === f.value ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, SKU, category"
            aria-label="Search products"
            className="h-10 pl-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-border text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-semibold">Product</th>
              <th scope="col" className="px-3 py-3 font-semibold">Metal</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Weight</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Making</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Stock</th>
              <th scope="col" className="px-3 py-3 text-right font-semibold">Price today</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => {
              const price = productPrice(p, rates)
              return (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-accent/40">
                  <td className="px-5 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-foreground">{p.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {p.sku} · {p.category}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-4">
                    <span className="flex items-center gap-2 text-foreground">
                      <MetalDot metal={p.metal} />
                      {METAL_LABEL[p.metal]} <span className="font-mono text-xs text-muted-foreground">{p.purity}</span>
                    </span>
                  </td>
                  <td className="px-3 py-4 text-right font-mono text-foreground">{p.weightGrams}g</td>
                  <td className="px-3 py-4 text-right font-mono text-muted-foreground">{p.makingChargePct}%</td>
                  <td className={cn('px-3 py-4 text-right font-mono font-semibold', p.stock < 8 ? 'text-destructive' : 'text-foreground')}>
                    {p.stock}
                  </td>
                  <td className="px-3 py-4 text-right font-mono font-bold text-foreground">{formatINR(price.total)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => toggleFavourite(p.id)}
                        disabled={!isAdmin}
                        aria-pressed={p.favourite}
                        aria-label={p.favourite ? `Unfavourite ${p.name}` : `Favourite ${p.name}`}
                      >
                        <Star className={cn(p.favourite && 'fill-gold text-gold')} />
                      </Button>
                      {isAdmin && (
                        <>
                          <Button variant="ghost" size="icon-sm" onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`}>
                            <Pencil />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => {
                              if (window.confirm(`Delete ${p.name}?`)) deleteProduct(p.id)
                            }}
                            aria-label={`Delete ${p.name}`}
                            className="hover:text-destructive"
                          >
                            <Trash2 />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-muted-foreground">
                  No products match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ProductDialog open={dialogOpen} onOpenChange={setDialogOpen} product={editing} />
    </>
  )
}
