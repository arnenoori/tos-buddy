import clsx from 'clsx';
import Head from 'next/head';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Container } from '~/components/Container';
import { field } from '~/components/field';
import { WebsiteList } from '~/components/WebsiteList';
import { type SiteCard, sites, toCard } from '~/lib/sites';

const SITES_PER_PAGE = 40;

const pageButton = 'h-11 px-4 font-semibold text-ink hover:text-teal-deep disabled:text-quiet disabled:opacity-60';

export function getStaticProps() {
  const categories = [...new Set(sites.map((site) => site.category))].toSorted();
  return { props: { categories, sites: sites.map((site) => toCard(site)) } };
}

interface Props {
  categories: Array<string>;
  sites: Array<SiteCard>;
}

export default function WebsitesPage({ categories, sites: allSites }: Props) {
  const searchBox = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const wanted = search.trim().toLowerCase();
  const found = allSites.filter(
    (site) => (!category || site.category === category) && site.name.toLowerCase().includes(wanted),
  );
  const pageCount = Math.ceil(found.length / SITES_PER_PAGE);
  const firstOnPage = (currentPage - 1) * SITES_PER_PAGE;

  const showPage = (page: number) => {
    setCurrentPage(page);
    list.current?.focus();
  };

  return (
    <>
      <Head>
        <title>Find a simplified terms of service</title>
        <meta name="description" content="Terms of services simplified for our understanding" />
      </Head>
      <Container className="pt-12 sm:pt-20">
        <h1 className="text-4xl tracking-tight sm:text-5xl">Find a website</h1>
        <div className="mb-10 mt-8 flex flex-col gap-3 sm:flex-row">
          <input
            ref={searchBox}
            type="search"
            aria-label="Search websites"
            placeholder="Search websites"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            className={clsx(field, 'sm:max-w-sm')}
          />
          <select
            aria-label="Category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setCurrentPage(1);
            }}
            className={clsx(field, 'sm:w-52')}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>

        {found.length > 0 ? (
          <div ref={list} tabIndex={-1} aria-label={`Websites, page ${currentPage} of ${pageCount}`} role="region" className="focus:outline-none">
            <WebsiteList sites={found.slice(firstOnPage, firstOnPage + SITES_PER_PAGE)} />
          </div>
        ) : (
          <div role="status" className="border-t border-line py-10 text-lg">
            <p>
              {wanted ? `No summary for “${search.trim()}”` : 'No summaries'}
              {category && ` in ${category}`}.
            </p>
            <p className="mt-2">
              {category ? (
                <button type="button" onClick={() => {
                    setCategory('');
                    searchBox.current?.focus();
                  }} className="font-semibold text-ink underline underline-offset-4 hover:text-teal-deep">
                  Look in all categories
                </button>
              ) : (
                <Link href="/add-a-website" className="font-semibold text-ink underline underline-offset-4 hover:text-teal-deep">
                  Add a website
                </Link>
              )}
            </p>
          </div>
        )}

        {pageCount > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <button type="button" onClick={() => showPage(currentPage - 1)} disabled={currentPage === 1} className={pageButton}>
              Previous
            </button>
            <span>
              Page {currentPage} of {pageCount}
            </span>
            <button type="button" onClick={() => showPage(currentPage + 1)} disabled={currentPage === pageCount} className={pageButton}>
              Next
            </button>
          </div>
        )}
      </Container>
    </>
  );
}
