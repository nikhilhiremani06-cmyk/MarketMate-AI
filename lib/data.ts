export type Metal = 'gold' | 'silver' | 'platinum'

export type Purity = '24K' | '22K' | '18K' | '999' | '925' | '950'

export const PURITY_BY_METAL: Record<Metal, Purity[]> = {
  gold: ['24K', '22K', '18K'],
  silver: ['999', '925'],
  platinum: ['950'],
}

export const PURITY_FACTOR: Record<Purity, number> = {
  '24K': 1,
  '22K': 0.916,
  '18K': 0.75,
  '999': 1,
  '925': 0.925,
  '950': 1,
}

export const CATEGORIES = ['Coins & Bars', 'Jewellery', 'Bangles', 'Rings', 'Chains', 'Utensils'] as const
export type Category = (typeof CATEGORIES)[number]

export type Product = {
  id: string
  name: string
  sku: string
  metal: Metal
  purity: Purity
  category: Category
  weightGrams: number
  makingChargePct: number
  stock: number
  favourite: boolean
}

/** Rates in INR. Gold & platinum per 10g of 24K/pure, silver per 1kg of 999. */
export type Rates = {
  gold: number
  silver: number
  platinum: number
  previous: { gold: number; silver: number; platinum: number }
  updatedAt: string
}

export const GST_RATE = 0.03

export const INITIAL_RATES: Rates = {
  gold: 132450,
  silver: 184200,
  platinum: 42300,
  previous: { gold: 131180, silver: 186050, platinum: 41960 },
  updatedAt: new Date('2026-12-08T10:30:00+05:30').toISOString(),
}

export const INITIAL_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Lakshmi Gold Coin', sku: 'GC-24-010', metal: 'gold', purity: '24K', category: 'Coins & Bars', weightGrams: 10, makingChargePct: 2, stock: 42, favourite: true },
  { id: 'p2', name: 'Temple Kada Bangle', sku: 'GB-22-032', metal: 'gold', purity: '22K', category: 'Bangles', weightGrams: 32, makingChargePct: 12, stock: 9, favourite: true },
  { id: 'p3', name: 'Rope Chain 20"', sku: 'GCH-22-018', metal: 'gold', purity: '22K', category: 'Chains', weightGrams: 18.5, makingChargePct: 10, stock: 14, favourite: false },
  { id: 'p4', name: 'Solitaire Band', sku: 'GR-18-006', metal: 'gold', purity: '18K', category: 'Rings', weightGrams: 6.2, makingChargePct: 18, stock: 6, favourite: false },
  { id: 'p5', name: 'Fine Silver Bar 1kg', sku: 'SB-999-1000', metal: 'silver', purity: '999', category: 'Coins & Bars', weightGrams: 1000, makingChargePct: 1, stock: 11, favourite: true },
  { id: 'p6', name: 'Pooja Thali Set', sku: 'SU-925-450', metal: 'silver', purity: '925', category: 'Utensils', weightGrams: 450, makingChargePct: 8, stock: 7, favourite: false },
  { id: 'p7', name: 'Ghungroo Anklet Pair', sku: 'SJ-925-055', metal: 'silver', purity: '925', category: 'Jewellery', weightGrams: 55, makingChargePct: 14, stock: 23, favourite: false },
  { id: 'p8', name: 'Platinum Couple Bands', sku: 'PR-950-011', metal: 'platinum', purity: '950', category: 'Rings', weightGrams: 11, makingChargePct: 15, stock: 4, favourite: true },
]

export const CITY_PREMIUM: { city: string; gold: number; silver: number }[] = [
  { city: 'Mumbai', gold: 0, silver: 0 },
  { city: 'Delhi', gold: 150, silver: 0 },
  { city: 'Chennai', gold: 870, silver: 9800 },
  { city: 'Kolkata', gold: 0, silver: 0 },
  { city: 'Bengaluru', gold: 0, silver: 0 },
  { city: 'Hyderabad', gold: 0, silver: 9800 },
  { city: 'Ahmedabad', gold: 50, silver: 0 },
  { city: 'Jaipur', gold: 150, silver: 0 },
]

export function ratePerGram(rates: Pick<Rates, Metal>, metal: Metal, purity: Purity) {
  const base = metal === 'silver' ? rates.silver / 1000 : rates[metal] / 10
  return base * PURITY_FACTOR[purity]
}

export function productPrice(product: Product, rates: Pick<Rates, Metal>) {
  const metalValue = ratePerGram(rates, product.metal, product.purity) * product.weightGrams
  const making = metalValue * (product.makingChargePct / 100)
  const subtotal = metalValue + making
  const gst = subtotal * GST_RATE
  return { metalValue, making, gst, total: subtotal + gst }
}

export function pctChange(current: number, previous: number) {
  if (!previous) return 0
  return ((current - previous) / previous) * 100
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const inrCompact = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 2,
})

export function formatINR(value: number) {
  return inrFormatter.format(Math.round(value))
}

export function formatINRCompact(value: number) {
  return inrCompact.format(value)
}

export const METAL_LABEL: Record<Metal, string> = {
  gold: 'Gold',
  silver: 'Silver',
  platinum: 'Platinum',
}

export const METAL_UNIT: Record<Metal, string> = {
  gold: '10g · 24K',
  silver: '1kg · 999',
  platinum: '10g · 950',
}

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export type HistoryPoint = { date: string; gold: number; silver: number }

/**
 * Indicative 365-day history that ends at the current admin-set rates.
 * Built backwards with a seeded walk so it is stable across renders.
 */
export function buildHistory(goldNow: number, silverNow: number, days = 365): HistoryPoint[] {
  const rand = seeded(20261208)
  const points: HistoryPoint[] = []
  let gold = goldNow
  let silver = silverNow
  const end = new Date('2026-12-08T00:00:00+05:30')
  for (let i = 0; i < days; i++) {
    const d = new Date(end)
    d.setDate(end.getDate() - i)
    points.push({ date: d.toISOString().slice(0, 10), gold: Math.round(gold), silver: Math.round(silver) })
    gold = gold / (1 + 0.00072 + (rand() - 0.5) * 0.014)
    silver = silver / (1 + 0.00095 + (rand() - 0.5) * 0.026)
  }
  return points.reverse()
}
