// api/findTos.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { crawlTos, getWebsiteData } from '~/lib/crawl';
import { createRateLimiter, getClient } from '~/lib/rate-limit';
import { parsePublicUrl, resolvePublicAddress } from '~/lib/safe-url';

const MAX_CONCURRENT_CRAWLS = 2;
const BUSY_RETRY_SECONDS = 30;

const checkRateLimit = createRateLimiter({ limit: 5, maxClients: 10_000, windowMs: 10 * 60 * 1000 });
let runningCrawls = 0;
const crawlingClients = new Set<string>();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  // Normalize the URL
  const input = String(req.body?.url ?? '').trim();
  let hostname: string;
  let url: string;
  try {
    const parsedUrl = parsePublicUrl(/^[a-z][\d+.a-z-]*:\/\//i.test(input) ? input : `https://${input}`);
    hostname = parsedUrl.hostname;
    url = parsedUrl.origin;
  } catch {
    res.status(400).json({ message: 'Invalid URL provided' });
    return;
  }

  // The scripts in web/scripts send many websites in a row to the development server.
  const client = process.env.NODE_ENV === 'development' ? null : getClient(req);

  if (runningCrawls >= MAX_CONCURRENT_CRAWLS || crawlingClients.has(client)) {
    res.setHeader('Retry-After', BUSY_RETRY_SECONDS);
    res.status(429).json({ message: 'Too many websites are being processed. Try again in a minute.' });
    return;
  }

  const waitSeconds = client === null ? 0 : checkRateLimit(client);
  if (waitSeconds > 0) {
    res.setHeader('Retry-After', waitSeconds);
    res.status(429).json({ message: 'Too many requests. Try again in a few minutes.' });
    return;
  }

  runningCrawls++;
  if (client !== null) {
    crawlingClients.add(client);
  }
  try {
    try {
      await resolvePublicAddress(hostname);
    } catch {
      res.status(400).json({ message: 'Invalid URL provided' });
      return;
    }

    console.log('Received POST request with normalized URL:', url);

    const websiteData = await getWebsiteData(url);
    if (websiteData) {
      await crawlTos({ ...websiteData, url });
      console.log('Successfully crawled ToS for URL:', url);
      res.status(200).json({ message: 'ToS crawled successfully' });
    } else {
      console.error('Failed to fetch or create website data for URL:', url);
      res.status(500).json({ message: 'Failed to fetch or create website data' });
    }
  } catch (error) {
    console.error('Error crawling ToS:', error);
    res.status(500).json({ message: 'Failed to crawl ToS' });
  } finally {
    runningCrawls--;
    crawlingClients.delete(client);
  }
}
