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

const textLink = 'underline underline-offset-4 hover:text-teal-deep';

/** Which sections a statement comes from: `Terms: “License”, “Purpose”`, each document linked once. */
function Sources({ site, sources }: { site: Site; sources: Statement['sources'] }) {
  return (['terms', 'privacy'] as const).map((document) => {
    const sections = sources.filter((source) => source.document === document).map(({ section }) => `“${section}”`);
    return (
      sections.length > 0 && (
        <span key={document} className="mt-1.5 block text-sm text-quiet">
          <a href={site[document].url} target="_blank" rel="noopener noreferrer" className={textLink}>
            {documentNames[document]}
          </a>
          : {sections.join(', ')}
        </span>
      )
    );
  });
}

function Document({ site, document }: { site: Site; document: Source['document'] }) {
  const { dated, url } = site[document];
  return (
    <>
      <a href={url} target="_blank" rel="noopener noreferrer" className={textLink}>
        {documentNames[document].toLowerCase()}
      </a>
      {dated && ` (${formatDate(dated)})`}
    </>
  );
}

function Section({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <section className="grid gap-x-12 gap-y-3 border-t border-line py-8 lg:grid-cols-3">
      <h2 className="text-xl">{title}</h2>
      <div className="lg:col-span-2">{children}</div>
    </section>
  );
}

function WebsitePage({ site }: { site: Site }) {
  const sections: Array<[string, Statement]> = [
    ['What they collect', site.dataCollection],
    ['Your rights', site.userRights],
    ['If something goes wrong', site.liability],
    ['Leaving', site.termination],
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
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-ink">{site.verdict}</p>
        <p className="mb-12 mt-5 max-w-3xl text-sm text-quiet">
          We read the US English <Document site={site} document="terms" /> and <Document site={site} document="privacy" /> on{' '}
          {formatDate(site.readOn)}. This is a summary, not legal advice.
        </p>

        <Section title="Worth knowing">
          <ul className="space-y-5">
            {site.risks.map((risk) => (
              <li key={risk.text} className="text-ink">
                {risk.text}
                <Sources site={site} sources={risk.sources} />
              </li>
            ))}
          </ul>
        </Section>
        {sections.map(([title, statement]) => (
          <Section key={title} title={title}>
            <p>{statement.text}</p>
            <Sources site={site} sources={statement.sources} />
          </Section>
        ))}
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
