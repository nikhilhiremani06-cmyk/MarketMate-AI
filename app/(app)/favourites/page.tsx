import { PageHeader } from '@/components/app/page-header'
import { FavouritesGrid } from '@/components/favourites/favourites-grid'

export default function FavouritesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shortlist"
        title="My Favourites"
        description="Products you watch most closely. Their prices move with the market, so you always quote the right number."
      />
      <FavouritesGrid />
    </>
  )
}
