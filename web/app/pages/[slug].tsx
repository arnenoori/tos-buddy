import { IconChevronLeft } from '@supabase/ui';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { Layout } from '~/components/Layout';
import SectionContainer from '~/components/SectionContainer';
import type { Site, Source, Statement } from '~/data/sites/types';
import { formatDate } from '~/lib/format-date';
import { sites } from '~/lib/sites';

const documentNames: Record<Source['document'], string> = {
  privacy: 'Privacy policy',
  terms: 'Terms',
};

function Sources({ site, sources }: { site: Site; sources: Statement['sources'] }) {
  return (
    <span className="block text-sm text-gray-900">
      {sources.map(({ document, section }, index) => (
        <span key={`${document}-${section}`}>
          {index > 0 && '; '}
          <a href={site[document].url} target="_blank" rel="noopener noreferrer">
            {documentNames[document]}
          </a>
          , “{section}”
        </span>
      ))}
    </span>
  );
}

function WebsitePage({ site }: { site: Site }) {
  const sections: Array<[string, Statement]> = [
    ['Data collection', site.dataCollection],
    ['Your rights', site.userRights],
    ['Limits on liability', site.liability],
    ['Cancelling and account closure', site.termination],
  ];

  return (
    <>
      <Head>
        <title>{`${site.name} | TOS Buddy`}</title>
        <meta name="description" content={site.verdict} />
      </Head>

      <Layout>
        <SectionContainer>
          <div className="max-w-5xl col-span-12 mx-auto mb-2 space-y-12 lg:col-span-2">
            <Link href="/websites" className="flex items-center transition-colors cursor-pointer text-scale-1200 hover:text-scale-1000">
              <IconChevronLeft style={{ padding: 0 }} />
              Back
            </Link>

            <h1 className="h1" style={{ marginBottom: 0 }}>
              {site.name}
            </h1>

            <div className="grid gap-3 space-y-16 lg:grid-cols-4 lg:space-y-0">
              <div className="lg:col-span-3">
                <div className="prose">
                  <h3>Summary</h3>
                  {sections.map(([title, statement]) => (
                    <div key={title} className="mb-4">
                      <strong>{title}:</strong> <span>{statement.text}</span>
                      <Sources site={site} sources={statement.sources} />
                    </div>
                  ))}
                  <h3>Potential dangers</h3>
                  <ul>
                    {site.risks.map((risk) => (
                      <li key={risk.text} className="mb-2">
                        {risk.text}
                        <Sources site={site} sources={risk.sources} />
                      </li>
                    ))}
                  </ul>
                  <h3>Overall assessment</h3>
                  <p>{site.verdict}</p>
                  <p className="text-sm text-gray-900">This is a summary of the US English versions, not legal advice.</p>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="p-4 border rounded-lg shadow-md">
                  <h3 className="text-scale-1200" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>About this summary</h3>
                  <p><strong>Description:</strong> {site.description}</p>
                  <p><strong>Category:</strong> {site.category}</p>
                  <p><strong>We read it on:</strong> {formatDate(site.readOn)}</p>
                  {(['terms', 'privacy'] as const).map((document) => (
                    <p key={document}>
                      <a href={site[document].url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                        {documentNames[document]}
                      </a>
                      {site[document].dated && <>, dated {formatDate(site[document].dated)}</>}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </Layout>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  fallback: false,
  paths: sites.map((site) => ({ params: { slug: site.name } })),
});

export const getStaticProps: GetStaticProps<{ site: Site }> = ({ params }) => {
  const site = sites.find(({ name }) => name === params?.slug);
  return site ? { props: { site } } : { notFound: true };
};

export default WebsitePage;
