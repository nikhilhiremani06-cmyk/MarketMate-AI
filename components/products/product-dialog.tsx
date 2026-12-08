'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  CATEGORIES,
  PURITY_BY_METAL,
  formatINR,
  productPrice,
  type Category,
  type Metal,
  type Product,
  type Purity,
} from '@/lib/data'
import { useStore } from '@/lib/store'

type Draft = Omit<Product, 'id' | 'favourite'>

const EMPTY: Draft = {
  name: '',
  sku: '',
  metal: 'gold',
  purity: '22K',
  category: 'Jewellery',
  weightGrams: 10,
  makingChargePct: 10,
  stock: 1,
}

const selectClass =
  'h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&>option]:bg-popover'

export function ProductDialog({
  open,
  onOpenChange,
  product,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  product?: Product | null
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open && <ProductForm key={product?.id ?? 'new'} product={product} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function ProductForm({ product, onDone }: { product?: Product | null; onDone: () => void }) {
  const { addProduct, updateProduct, rates } = useStore()
  const [draft, setDraft] = useState<Draft>(() => (product ? { ...product } : EMPTY))
  const [error, setError] = useState<string | null>(null)

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }))
  }

  function changeMetal(metal: Metal) {
    setDraft((d) => ({ ...d, metal, purity: PURITY_BY_METAL[metal][0] }))
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const name = draft.name.trim()
    if (name.length < 2 || name.length > 80) return setError('Name must be 2–80 characters.')
    if (!(draft.weightGrams > 0 && draft.weightGrams <= 100000)) return setError('Weight must be between 0 and 100,000 g.')
    if (!(draft.makingChargePct >= 0 && draft.makingChargePct <= 100)) return setError('Making charge must be 0–100%.')
    if (!Number.isInteger(draft.stock) || draft.stock < 0) return setError('Stock must be a whole number.')

    const clean: Draft = { ...draft, name, sku: draft.sku.trim() || `MM-${Date.now().toString().slice(-6)}` }
    if (product) updateProduct(product.id, clean)
    else addProduct(clean)
    onDone()
  }

  const preview = productPrice({ ...draft, id: 'preview', favourite: false }, rates)

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <DialogHeader>
        <DialogTitle className="text-lg font-semibold">{product ? 'Edit product' : 'Add product'}</DialogTitle>
        <DialogDescription>Price updates automatically from today&apos;s metal rate, making charge and 3% GST.</DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="p-name">Product name</Label>
          <Input id="p-name" value={draft.name} onChange={(e) => set('name', e.target.value)} placeholder="Temple Kada Bangle" className="h-10" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="p-sku">SKU</Label>
          <Input id="p-sku" value={draft.sku} onChange={(e) => set('sku', e.target.value)} placeholder="Auto-generated" className="h-10 font-mono" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="p-category">Category</Label>
          <select id="p-category" className={selectClass} value={draft.category} onChange={(e) => set('category', e.target.value as Category)}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="p-metal">Metal</Label>
          <select id="p-metal" className={selectClass} value={draft.metal} onChange={(e) => changeMetal(e.target.value as Metal)}>
            <option value="gold">Gold</option>
            <option value="silver">Silver</option>
            <option value="platinum">Platinum</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="p-purity">Purity</Label>
          <select id="p-purity" className={selectClass} value={draft.purity} onChange={(e) => set('purity', e.target.value as Purity)}>
            {PURITY_BY_METAL[draft.metal].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="p-weight">Weight (g)</Label>
          <Input
            id="p-weight"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            value={draft.weightGrams}
            onChange={(e) => set('weightGrams', Number(e.target.value))}
            className="h-10 font-mono"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="p-making">Making charge (%)</Label>
          <Input
            id="p-making"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            value={draft.makingChargePct}
            onChange={(e) => set('makingChargePct', Number(e.target.value))}
            className="h-10 font-mono"
          />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="p-stock">Units in stock</Label>
          <Input
            id="p-stock"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={draft.stock}
            onChange={(e) => set('stock', Number(e.target.value))}
            className="h-10 font-mono"
          />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3">
        <span className="text-xs text-muted-foreground">Selling price today</span>
        <span className="font-mono text-lg font-bold text-foreground">{formatINR(preview.total)}</span>
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" className="font-semibold">
          {product ? 'Save changes' : 'Add product'}
        </Button>
      </DialogFooter>
    </form>
  )
}
