import clsx from 'clsx';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { Container } from '~/components/Container';
import { field } from '~/components/field';
import GitHubLink from '~/components/GitHubLink';
import { Logo } from '~/components/Logo';
import type { SiteCard } from '~/lib/sites';

const navLink = 'h-11 items-center font-medium text-ink hover:text-teal-deep';

function Search({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Array<SiteCard> | null>(null);
  const latestQuery = useRef('');
  const router = useRouter();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    const wanted = value.trim();
    setQuery(value);
    latestQuery.current = wanted;
    if (!wanted) {
      setResults(null);
      return;
    }

    try {
      const response = await fetch(`/api/search?query=${encodeURIComponent(wanted)}`);
      const found = await response.json();
      // A slow answer to an older query must not replace a newer one.
      if (response.ok && latestQuery.current === wanted) {
        setResults(found);
      }
    } catch {
      setResults(null);
    }
  };

  return (
    <div
      role="search"
      className="relative flex flex-1 items-center gap-2 sm:max-w-xs"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          onClose();
        }
      }}
    >
      <input
        // The person just asked for this box, so typing should go into it.
        autoFocus
        type="text"
        enterKeyHint="search"
        aria-label="Search websites"
        className={clsx(field, 'flex-1')}
        placeholder="Search websites"
        value={query}
        onChange={handleChange}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && results?.[0]) {
            void router.push(`/${results[0].name}`);
          }
        }}
      />
      <button type="button" aria-label="Close search" className="-mr-3 grid size-11 place-items-center text-ink hover:text-teal-deep" onClick={onClose}>
        <XMarkIcon className="size-5" aria-hidden="true" />
      </button>
      {results && (
        <div className="absolute inset-x-0 top-full mt-2 rounded-xl border border-line bg-white py-2 shadow-lg shadow-ink/5">
          {results.length === 0 && <p role="status" className="px-4 py-2">No website by that name.</p>}
          <ul>
            {results.map((site) => (
              <li key={site.slug}>
                <Link href={`/${site.name}`} onClick={onClose} className="block break-words px-4 py-2.5 text-ink hover:bg-surface">
                  {site.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  // Null until search is first opened, so closing it can put the focus back on its button.
  const [isSearching, setIsSearching] = useState<boolean | null>(null);

  return (
    <header className="relative z-20 py-4">
      <Container className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link href="/" className={clsx('h-11 shrink-0 items-center', isSearching ? 'hidden sm:flex' : 'flex')}>
          <Logo className="h-8 w-auto" />
        </Link>
        {isSearching ? (
          <Search onClose={() => setIsSearching(false)} />
        ) : (
          <nav aria-label="Main" className="flex items-center gap-x-6">
            <Link href="/websites" className={clsx(navLink, 'inline-flex')}>
              Websites
            </Link>
            {/* On a phone these two are in the footer. */}
            <Link href="/add-a-website" className={clsx(navLink, 'hidden sm:inline-flex')}>
              Add a website
            </Link>
            <span className="hidden sm:block">
              <GitHubLink />
            </span>
            <button
              type="button"
              autoFocus={isSearching === false}
              aria-label="Search"
              className="-mx-3 grid size-11 place-items-center text-ink hover:text-teal-deep"
              onClick={() => setIsSearching(true)}
            >
              <MagnifyingGlassIcon className="size-5" aria-hidden="true" />
            </button>
          </nav>
        )}
      </Container>
    </header>
  );
}
