'use client'

import { Star } from 'lucide-react'
import { formatINR, productPrice, METAL_LABEL, type Product } from '@/lib/data'
import { useStore } from '@/lib/store'
import { MetalDot } from '@/components/products/metal-dot'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  const { rates, toggleFavourite, role } = useStore()
  const price = productPrice(product, rates)

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            <MetalDot metal={product.metal} />
            {METAL_LABEL[product.metal]} · {product.purity}
          </p>
          <h3 className="truncate text-base font-semibold text-foreground">{product.name}</h3>
        </div>
        <button
          type="button"
          onClick={() => toggleFavourite(product.id)}
          disabled={role !== 'admin'}
          aria-pressed={product.favourite}
          aria-label={product.favourite ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
          className="rounded-md p-1 text-muted-foreground transition-colors hover:text-gold disabled:pointer-events-none"
        >
          <Star className={cn('size-4', product.favourite && 'fill-gold text-gold')} />
        </button>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-mono text-xl font-bold tracking-tight text-foreground">{formatINR(price.total)}</span>
          <span className="text-xs text-muted-foreground">
            {product.weightGrams}g · {product.makingChargePct}% making · incl. GST
          </span>
        </div>
        <span
          className={cn(
            'rounded-full px-2 py-0.5 font-mono text-xs font-semibold',
            product.stock < 8 ? 'bg-destructive/15 text-destructive' : 'bg-secondary text-muted-foreground',
          )}
        >
          {product.stock} in stock
        </span>
      </div>
    </article>
  )
}
