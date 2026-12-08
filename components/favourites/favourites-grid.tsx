'use client'

import Link from 'next/link'
import { Star } from 'lucide-react'
import { formatINR, productPrice } from '@/lib/data'
import { useStore } from '@/lib/store'
import { ProductCard } from '@/components/products/product-card'

export function FavouritesGrid() {
  const { products, rates } = useStore()
  const favourites = products.filter((p) => p.favourite)
  const total = favourites.reduce((sum, p) => sum + productPrice(p, rates).total * p.stock, 0)

  if (favourites.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
        <Star className="size-6 text-muted-foreground" aria-hidden="true" />
        <p className="text-base font-semibold text-foreground">No favourites yet</p>
        <p className="max-w-sm text-sm text-muted-foreground">Star a product to keep it on your shortlist and dashboard.</p>
        <Link href="/products" className="text-sm font-medium text-primary underline underline-offset-4">
          Browse products
        </Link>
      </div>
    )
  }

  return (
    <>
      <p className="text-sm text-muted-foreground">
        {favourites.length} favourites · combined stock value{' '}
        <span className="font-mono font-semibold text-foreground">{formatINR(total)}</span>
      </p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {favourites.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}
