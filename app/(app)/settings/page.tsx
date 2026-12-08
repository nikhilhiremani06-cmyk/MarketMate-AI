import { PageHeader } from '@/components/app/page-header'
import { RatesForm } from '@/components/settings/rates-form'

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admin controls"
        title="Rates & Settings"
        description="Set today's benchmark rates. Every product price, chart and city rate across MarketMate recalculates instantly."
      />
      <RatesForm />
    </>
  )
}
