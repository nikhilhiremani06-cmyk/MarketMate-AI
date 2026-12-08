import { PageHeader } from '@/components/app/page-header'
import { MetalRateCards } from '@/components/dashboard/metal-rate-cards'
import { InventorySummary } from '@/components/dashboard/inventory-summary'
import { TopProducts } from '@/components/dashboard/top-products'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { FavouritesStrip } from '@/components/favourites/favourites-strip'

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admin dashboard"
        title="Good morning. Here's your market."
        description="Today's bullion rates for the Indian market, your inventory value at those rates, and what changed recently."
      />
      <MetalRateCards />
      <InventorySummary />
      <FavouritesStrip />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <TopProducts />
        </div>
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>
      </div>
    </>
  )
}
