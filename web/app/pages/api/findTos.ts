import { NextApiRequest, NextApiResponse } from 'next';
import { findSiteByUrl } from '~/lib/sites';
import { parseWebAddress } from '~/lib/web-address';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  let url: string;
  try {
    url = parseWebAddress(String(req.body?.url ?? '')).origin;
  } catch {
    res.status(400).json({ message: 'That does not look like a web address.' });
    return;
  }

  const known = findSiteByUrl(url);
  if (known) {
    res.status(200).json({ message: `We already have ${known.name}.`, path: `/${known.slug}` });
    return;
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || !process.env.ANTHROPIC_API_KEY) {
    res.status(503).json({ message: 'We cannot add new websites at the moment. Nothing was saved.' });
    return;
  }

  try {
    // Loaded here because the crawler needs the database settings checked above.
    const { crawlTos, getWebsiteData, hasStoredSummary } = await import('./crawl');
    const websiteData = await getWebsiteData(url);
    if (!websiteData) {
      console.error('Failed to fetch or create website data for URL:', url);
      res.status(503).json({ message: 'We cannot add new websites at the moment.' });
      return;
    }

    if ((await hasStoredSummary(websiteData.websiteId)) || (await crawlTos({ ...websiteData, url }))) {
      res.status(200).json({ message: 'We found its terms. The summary will appear here once we have checked it.' });
    } else {
      res.status(422).json({ message: 'We could not get a summary of the terms on that website.' });
    }
  } catch (error) {
    console.error('Error crawling ToS:', error);
    res.status(500).json({ message: 'Something went wrong while reading that website. Please try again later.' });
  }
}
