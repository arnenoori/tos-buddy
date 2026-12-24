import clsx from 'clsx';
import { Container } from '~/components/Container';
import { field } from '~/components/field';
import { Logo } from '~/components/Logo';
import Link from 'next/link';
import GitHubLink from './GitHubLink';
import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import type { SiteCard } from '~/lib/sites';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchResults, setSearchResults] = useState<Array<SiteCard>>([]);

  const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      // Perform search request to the server
      const response = await fetch(`/api/search?query=${encodeURIComponent(query.trim())}`);
      const results = await response.json();
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const closeSearch = () => {
    setIsSearchExpanded(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  return (
    <header className="relative z-20 py-5">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Link href="/">
          <Logo className="h-8 w-auto" />
        </Link>
        <div className="flex items-center gap-x-6">
          <Link href="/websites" className="font-medium text-ink hover:text-teal-deep">
            Websites
          </Link>
          <Link href="/add-a-website" className="font-medium text-ink hover:text-teal-deep">
            Add a website
          </Link>
          <GitHubLink />
          <div className="relative flex items-center gap-2">
            {isSearchExpanded && (
              <input
                type="search"
                aria-label="Search websites"
                className={clsx(field, 'w-48')}
                placeholder="Search"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            )}
            <button
              type="button"
              aria-label="Search"
              aria-expanded={isSearchExpanded}
              className="-m-2 p-2 text-ink hover:text-teal-deep"
              onClick={() => setIsSearchExpanded(!isSearchExpanded)}
            >
              <MagnifyingGlassIcon className="size-5" aria-hidden="true" />
            </button>
            {isSearchExpanded && searchResults.length > 0 && (
              <ul className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-line bg-white py-2 shadow-lg shadow-ink/5">
                {searchResults.map((site) => (
                  <li key={site.slug}>
                    <Link href={`/${site.name}`} onClick={closeSearch} className="block px-4 py-2 text-ink hover:bg-surface">
                      {site.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}
