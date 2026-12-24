import { PageMeta } from '~/components/PageMeta'
import { Hero } from '~/components/Hero'
import { AddWebsiteSection } from '~/components/AddWebsiteSection'
import { FeaturedSites } from '~/components/FeaturedSites'
import { type SiteCard, sites, toCard } from '~/lib/sites'

export function getStaticProps() {
  const newest = sites.toSorted((a, b) => b.readOn.localeCompare(a.readOn))
  return { props: { count: sites.length, featured: newest.slice(0, 3).map((site) => toCard(site)) } }
}

export default function Home({ count, featured }: { count: number; featured: Array<SiteCard> }) {
  return (
    <>
      <PageMeta
        title="TOS Buddy: terms of service, made easy to understand"
        description="Short summaries of long terms and privacy policies, so you know what you agree to."
      />
      <Hero count={count} />
      <FeaturedSites sites={featured} />
      <AddWebsiteSection />
    </>
  )
}