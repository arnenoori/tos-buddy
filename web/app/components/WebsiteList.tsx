import Link from 'next/link';
import type { SiteCard } from '~/lib/sites';

export function WebsiteList({ sites }: { sites: Array<SiteCard> }) {
  return (
    <ul role="list" className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
      {sites.map((site) => (
        <li key={site.slug} className="border-t border-line">
          <Link href={`/${site.name}`} className="group block h-full py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="min-w-0 text-xl underline-offset-4 group-hover:underline">{site.name}</h2>
              <span className="text-sm text-quiet">{site.category}</span>
            </div>
            <p className="mt-1">{site.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
