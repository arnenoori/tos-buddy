import Head from 'next/head';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Layout } from '~/components/Layout';
import SectionContainer from '~/components/SectionContainer';
import WebsiteTileGrid from '~/components/WebsiteTileGrid';
import { type SiteCard, sites, toCard } from '~/lib/sites';

const SITES_PER_PAGE = 40;

const pageButton =
  'px-4 py-2 mx-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 disabled:opacity-50 disabled:cursor-not-allowed';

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
    <Layout>
      <Head>
        <title>Find a simplified terms of service</title>
        <meta name="description" content="Terms of services simplified for our understanding" />
      </Head>
      <div className="px-4 pt-16 text-center sm:px-6 sm:pt-24 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">Find a simplified terms of service</h1>
        <p className="mt-4 text-lg leading-8 text-gray-600">Terms of services simplified for our understanding</p>
      </div>

      <SectionContainer>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row">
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
            className="h-11 w-full rounded-md border border-gray-300 px-3 text-base placeholder-gray-500 focus:border-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-900 sm:w-80"
          />
          <select
            aria-label="Category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setCurrentPage(1);
            }}
            className="h-11 rounded-md border border-gray-300 bg-white px-3 text-base focus:border-blue-900 focus:ring-1 focus:ring-blue-900"
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>

        {found.length > 0 ? (
          <div ref={list} tabIndex={-1} aria-label={`Websites, page ${currentPage} of ${pageCount}`} role="region" className="focus:outline-none">
            <WebsiteTileGrid sites={found.slice(firstOnPage, firstOnPage + SITES_PER_PAGE)} />
          </div>
        ) : (
          <div role="status" className="border-t border-gray-200 py-10 text-lg text-gray-900">
            <p>
              {wanted ? `No summary for “${search.trim()}”` : 'No summaries'}
              {category && ` in ${category}`}.
            </p>
            <p className="mt-2">
              {category ? (
                <button type="button" onClick={() => {
                    setCategory('');
                    searchBox.current?.focus();
                  }} className="font-semibold text-blue-900 underline">
                  Look in all categories
                </button>
              ) : (
                <Link href="/add-a-website" className="font-semibold text-blue-900 underline">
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
      </SectionContainer>
    </Layout>
  );
}
