import Head from 'next/head';

/** The page's title and description, as shown in a browser tab, a search result or a shared link. */
export function PageMeta({ description, title }: { description: string; title: string }) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} key="description" />
      <meta property="og:title" content={title} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
    </Head>
  );
}
