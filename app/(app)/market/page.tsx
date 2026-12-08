import { PageHeader } from '@/components/app/page-header'
import { PriceHistoryChart } from '@/components/market/price-history-chart'
import { ProductRatesChart } from '@/components/market/product-rates-chart'
import { CityRates } from '@/components/market/city-rates'
import { MarketInsights } from '@/components/market/market-insights'

export default function MarketPage() {
  return (
    <>
      <PageHeader
        eyebrow="Indian market"
        title="Market Analysis"
        description="Gold and silver trends in INR, rates across major Indian cities, and how today's market prices your products. Historical series are indicative and anchored to the rates you set."
      />
      <PriceHistoryChart />
      <div className="grid gap-6 xl:grid-cols-2">
        <ProductRatesChart />
        <CityRates />
      </div>
      <MarketInsights />
    </>
  )
}
