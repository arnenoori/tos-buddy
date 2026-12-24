import Link from 'next/link';
import type { SiteCard } from '~/lib/sites';

export default function WebsiteTileGrid({ sites }: { sites: Array<SiteCard> }) {
  return (
    <ul role="list" className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
      {sites.map((site) => (
        <li key={site.slug} className="border-t border-gray-200">
          <Link href={`/${site.name}`} className="group block h-full py-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-bold text-gray-1000 underline-offset-4 group-hover:underline">{site.name}</h2>
              <span className="text-sm text-gray-900">{site.category}</span>
            </div>
            <p className="mt-2 text-base text-gray-900">{site.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
