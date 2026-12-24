import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { Container } from '~/components/Container';
import type { Site, Source, Statement } from '~/data/sites/types';
import { formatDate } from '~/lib/format-date';
import { sites } from '~/lib/sites';

const documentNames: Record<Source['document'], string> = {
  privacy: 'Privacy policy',
  terms: 'Terms',
};

function Sources({ site, sources }: { site: Site; sources: Statement['sources'] }) {
  return (
    <span className="mt-1 block text-sm text-quiet">
      {sources.map(({ document, section }, index) => (
        <span key={`${document}-${section}`}>
          {index > 0 && '; '}
          <a href={site[document].url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teal-deep">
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

      <Container className="pt-12 sm:pt-20">
        <Link href="/websites" className="inline-flex min-h-11 items-center font-medium text-ink hover:text-teal-deep">
          All websites
        </Link>
        <h1 className="mt-3 text-4xl tracking-tight sm:text-5xl">{site.name}</h1>

        <div className="mt-10 grid gap-12 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <h2 className="text-2xl">Summary</h2>
            {sections.map(([title, statement]) => (
              <div key={title}>
                <h3 className="font-sans">{title}</h3>
                <p>{statement.text}</p>
                <Sources site={site} sources={statement.sources} />
              </div>
            ))}
            <h2 className="pt-4 text-2xl">Potential dangers</h2>
            <ul className="list-disc space-y-4 pl-5">
              {site.risks.map((risk) => (
                <li key={risk.text}>
                  {risk.text}
                  <Sources site={site} sources={risk.sources} />
                </li>
              ))}
            </ul>
            <h2 className="pt-4 text-2xl">Overall assessment</h2>
            <p>{site.verdict}</p>
            <p className="text-sm text-quiet">This is a summary of the US English versions, not legal advice.</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl">About this summary</h2>
            <p>{site.description}</p>
            <p>We read it on {formatDate(site.readOn)}.</p>
            {(['terms', 'privacy'] as const).map((document) => (
              <p key={document}>
                <a href={site[document].url} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4 hover:text-teal-deep">
                  {documentNames[document]}
                </a>
                {site[document].dated && <>, dated {formatDate(site[document].dated)}</>}
              </p>
            ))}
          </div>
        </div>
      </Container>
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
