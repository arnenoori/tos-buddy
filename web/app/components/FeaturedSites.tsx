import Link from 'next/link';
import { Container } from '~/components/Container';
import { formatDate } from '~/lib/format-date';
import type { SiteCard } from '~/lib/sites';

export function FeaturedSites({ sites }: { sites: Array<SiteCard> }) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <h2 className="text-3xl tracking-tight sm:text-4xl">Recently added</h2>
        <ul role="list" className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-3">
          {sites.map((site) => (
            <li key={site.slug} className="border-t border-line">
              <Link href={`/${site.slug}`} className="group block h-full py-6">
                <h3 className="text-xl underline-offset-4 group-hover:underline">{site.name}</h3>
                <p className="mt-2">{site.description}</p>
                <p className="mt-3 text-sm text-quiet">
                  <time dateTime={site.readOn}>{formatDate(site.readOn)}</time>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
