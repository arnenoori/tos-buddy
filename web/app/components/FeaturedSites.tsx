import Link from 'next/link';
import { Container } from '~/components/Container';
import { formatDate } from '~/lib/format-date';
import type { SiteCard } from '~/lib/sites';

export function FeaturedSites({ sites }: { sites: Array<SiteCard> }) {
  return (
    <section id="FeaturedSites" aria-label="FeaturedSites" className="py-20 sm:py-32">
      <Container>
        <h2 className="max-w-2xl mx-auto text-4xl font-medium tracking-tighter text-center font-display text-blue-1200 sm:text-5xl">
          Recently Added Websites
        </h2>
        <div className="grid max-w-2xl grid-cols-1 pt-10 mx-auto mt-10 border-t border-gray-200 gap-x-8 gap-y-16 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {sites.map((site) => (
            <article key={site.slug} className="flex flex-col items-start justify-between max-w-xl">
              <div className="flex items-center text-xs gap-x-4">
                <time dateTime={site.readOn} className="text-gray-1000">
                  {formatDate(site.readOn)}
                </time>
                <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-1000">
                  {site.category}
                </span>
              </div>
              <div className="relative group">
                <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-1000">
                  <Link href={`/${site.name}`}>
                    <span className="absolute inset-0" />
                    {site.name}
                  </Link>
                </h3>
                <p className="mt-5 text-sm leading-6 text-gray-900 line-clamp-3">
                  {site.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}