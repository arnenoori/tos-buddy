import { Hero } from '~/components/Hero'
import { Newsletter } from '~/components/Newsletter'
import { FeaturedSites } from '~/components/FeaturedSites'
import { type SiteCard, sites, toCard } from '~/lib/sites'
import MainLayout from './(main)/layout'

export function getStaticProps() {
  const newest = sites.toSorted((a, b) => b.readOn.localeCompare(a.readOn))
  return { props: { count: sites.length, featured: newest.slice(0, 3).map((site) => toCard(site)) } }
}

export default function Home({ count, featured }: { count: number; featured: Array<SiteCard> }) {
  return (
    <MainLayout>
      <>
        <Hero count={count} />
        <FeaturedSites sites={featured} />
        <Newsletter />
      </>
    </MainLayout>
  )
}