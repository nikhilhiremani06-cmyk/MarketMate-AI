'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { INITIAL_PRODUCTS, INITIAL_RATES, type Product, type Rates } from '@/lib/data'

export type Role = 'admin' | 'viewer'

export type Activity = { id: string; message: string; at: string }

type StoreValue = {
  role: Role
  setRole: (role: Role) => void
  products: Product[]
  rates: Rates
  activity: Activity[]
  addProduct: (product: Omit<Product, 'id' | 'favourite'>) => void
  updateProduct: (id: string, patch: Partial<Omit<Product, 'id'>>) => void
  deleteProduct: (id: string) => void
  toggleFavourite: (id: string) => void
  updateRates: (next: Pick<Rates, 'gold' | 'silver' | 'platinum'>) => void
}

const StoreContext = createContext<StoreValue | null>(null)

const INITIAL_ACTIVITY: Activity[] = [
  { id: 'a1', message: 'Gold 24K rate updated to ₹1,32,450 / 10g', at: '2026-12-08T10:30:00+05:30' },
  { id: 'a2', message: 'Restocked Lakshmi Gold Coin (+20)', at: '2026-12-08T09:12:00+05:30' },
  { id: 'a3', message: 'Platinum Couple Bands added to favourites', at: '2026-12-07T18:45:00+05:30' },
  { id: 'a4', message: 'New product: Ghungroo Anklet Pair', at: '2026-12-07T13:05:00+05:30' },
]

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('admin')
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)
  const [rates, setRates] = useState<Rates>(INITIAL_RATES)
  const [activity, setActivity] = useState<Activity[]>(INITIAL_ACTIVITY)

  const log = useCallback((message: string) => {
    setActivity((prev) => [{ id: crypto.randomUUID(), message, at: new Date().toISOString() }, ...prev].slice(0, 12))
  }, [])

  const addProduct = useCallback<StoreValue['addProduct']>(
    (product) => {
      setProducts((prev) => [{ ...product, id: crypto.randomUUID(), favourite: false }, ...prev])
      log(`New product: ${product.name}`)
    },
    [log],
  )

  const updateProduct = useCallback<StoreValue['updateProduct']>(
    (id, patch) => {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
      if (patch.name) log(`Updated product: ${patch.name}`)
    },
    [log],
  )

  const deleteProduct = useCallback<StoreValue['deleteProduct']>(
    (id) => {
      setProducts((prev) => {
        const target = prev.find((p) => p.id === id)
        if (target) log(`Removed product: ${target.name}`)
        return prev.filter((p) => p.id !== id)
      })
    },
    [log],
  )

  const toggleFavourite = useCallback<StoreValue['toggleFavourite']>((id) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, favourite: !p.favourite } : p)))
  }, [])

  const updateRates = useCallback<StoreValue['updateRates']>(
    (next) => {
      setRates((prev) => ({
        ...next,
        previous: { gold: prev.gold, silver: prev.silver, platinum: prev.platinum },
        updatedAt: new Date().toISOString(),
      }))
      log('Market rates updated by admin')
    },
    [log],
  )

  const value = useMemo(
    () => ({ role, setRole, products, rates, activity, addProduct, updateProduct, deleteProduct, toggleFavourite, updateRates }),
    [role, products, rates, activity, addProduct, updateProduct, deleteProduct, toggleFavourite, updateRates],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
