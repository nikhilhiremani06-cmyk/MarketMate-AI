'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useStore } from '@/lib/store'
import { ProductCard } from '@/components/products/product-card'

export function FavouritesStrip() {
  const { products } = useStore()
  const favourites = products.filter((p) => p.favourite).slice(0, 4)
  if (favourites.length === 0) return null

  return (
    <section aria-labelledby="fav-strip" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 id="fav-strip" className="text-base font-semibold text-foreground">
          Your favourites
        </h2>
        <Link href="/favourites" className="flex items-center gap-1 text-xs font-medium text-primary hover:underline">
          View all <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {favourites.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
