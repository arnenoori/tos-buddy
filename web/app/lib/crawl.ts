// Handles the main crawling functionality, used by api/findTos.
import { Configuration, PlaywrightCrawler, RequestQueue } from 'crawlee';
import axios from 'axios';
import type { Page } from 'playwright';
import { startPublicProxy } from '~/lib/public-proxy';
import { fetchPublicText, parsePublicUrl } from '~/lib/safe-url';
import { processContent } from '~/lib/summarization';
import { OTHER, parseSummary, rankTermsPage, sortTermsLinks, type Summary, TERMS } from '~/lib/terms-page';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { WebsiteRow } from '~/types/websites';

config();

const MAX_PAGES = 10;
const MAX_CRAWL_MS = 240_000;
const MAX_TEXT_LENGTH = 1_000_000;
const MAX_DOCUMENT_BYTES = 5 * 1024 * 1024;
const MAX_SAVE_MS = 10_000;

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

async function uploadText(filename: string, content: string): Promise<string | null> {
  const { data, error } = await supabase.storage
    .from('terms_of_service')
    .upload(filename, content, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    console.error('Error uploading ToS file to Supabase Storage:', error.message);
    return null;
  }

  console.log('ToS file uploaded to Supabase Storage:', data);
  return data.path;
}

async function insertTerms(websiteId: number, processedContent: string, tosUrl: string, filePath: string): Promise<boolean> {
  const { error } = await supabase
    .from('terms_of_service')
    .insert([
      {
        website_id: websiteId,
        simplified_content: processedContent,
        tos_url: tosUrl,
        file_path: filePath,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        version: 1 // Assuming versioning starts at 1, adjust accordingly
      }
    ])
    .abortSignal(AbortSignal.timeout(MAX_SAVE_MS));

  if (error) {
    console.error('Error inserting ToS data into Supabase:', error.message);
    return false;
  }

  console.log('ToS data inserted into Supabase:', tosUrl);
  return true;
}

async function hasSavedTerms(websiteId: number): Promise<boolean> {
  const { data, error } = await supabase
    .from('terms_of_service')
    .select('id')
    .eq('website_id', websiteId)
    .limit(1);

  // When this cannot be checked, assume there are some: no new document is better than the wrong one.
  return error !== null || data.length > 0;
}

export async function getWebsiteData(initialUrl: string): Promise<{ websiteId: number; siteName: string } | null> {
  const cleanedUrl = new URL(initialUrl).origin;

  // Check if the cleaned URL already exists in the database
  const { data: existingData, error: existingError } = await supabase
    .from('websites')
    .select('*')
    .eq('url', cleanedUrl);

  if (existingError) {
    console.error('Error checking website existence in Supabase:', existingError.message);
    return null;
  }

  // If the cleaned URL exists, return the first entry
  if (existingData && existingData.length > 0) {
    const firstEntry = existingData[0] as WebsiteRow;
    return { websiteId: firstEntry.id, siteName: firstEntry.site_name };
  }

  // Website doesn't exist, create a new entry
  console.log('Website not found in database, inserting new entry');

  // Extract metadata from the website
  let siteName = '';
  try {
    const html = await fetchPublicText(initialUrl);
    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    if (titleMatch) {
      const title = titleMatch[1].trim();
      const pipeIndex = title.indexOf('|');
      if (pipeIndex !== -1) {
        siteName = title.slice(0, pipeIndex).trim();
      }
    }
  } catch (error) {
    console.error('Error extracting metadata:', error.message);
  }

  // Fallback to domain name approach
  if (!siteName) {
    const domainParts = new URL(initialUrl).hostname.replace(/^www\./, '').split('.');
    const domainName = domainParts.length > 2 ? domainParts.at(-2) : domainParts[0];
    siteName = splitCamelCase(domainName);
  }

  const insertData = {
    url: cleanedUrl,
    site_name: siteName,
    last_crawled: new Date().toISOString(),
  };
  const { data: insertedData, error: insertError } = await supabase
    .from('websites')
    .insert(insertData)
    .single();

  if (insertError) {
    console.error('Error inserting website into Supabase:', insertError.message, insertError);
    return null;
  }

  if (insertedData) {
    const insertedRow = insertedData as WebsiteRow;
    return { websiteId: insertedRow.id, siteName: insertedRow.site_name };
  } else {
    // Check if the website was inserted successfully by querying the database
    const { data: insertedWebsite, error: queryError } = await supabase
      .from('websites')
      .select('*')
      .eq('url', cleanedUrl)
      .single();

    if (queryError) {
      console.error('Error querying inserted website:', queryError.message);
      return null;
    }

    if (insertedWebsite) {
      const insertedRow = insertedWebsite as WebsiteRow;
      return { websiteId: insertedRow.id, siteName: insertedRow.site_name };
    }
  }

  return null;
}

function splitCamelCase(str: string): string {
  return str.split(/(?=[A-Z])/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

  async function updateWebsiteData(websiteId: number, parsedContent: Summary, initialUrl: string, requestUrl: string, siteName: string, normalizedUrl: string) {
    const { error: websiteError } = await supabase
      .from('websites')
      .select('*')
      .eq('id', websiteId)
      .single();
  
    if (websiteError) {
      console.error('Error fetching website data from Supabase:', websiteError.message);
      return;
    }
  
    await supabase
      .from('websites')
      .update({
        slug: siteName.toLowerCase().replaceAll(/\s+/g, '-'),
        category: parsedContent.category,
        website: initialUrl,
        normalized_url: normalizedUrl,
        tos_url: requestUrl,
        // favicon_url: faviconUrl,
        simplified_overview: parsedContent.summary,
        docs: requestUrl,
        logo: `${siteName.toLowerCase()}_favicon.png`,
      })
      .eq('id', websiteId);
  }

// A name of its own for every save. example.com and example.org share a site name, and a website can be crawled again.
function generateFilename(urlString: string, pageTitle: string, websiteId: number): string {
  const urlObj = new URL(urlString);
  const domainParts = urlObj.hostname.replace(/^(www\.)?/, '').split('.');
  const siteName = domainParts.length > 2 ? domainParts.at(-2) : domainParts[0];

  let label = pageTitle.split(' – ')[0].toLowerCase().replaceAll(/[^a-z0-9]+/g, '_').replaceAll(/(^_+|_+$)/g, '');

  if (label.includes('terms_of_service') || label.includes('terms')) {
    label = 'tos';
  } else if (label.includes('privacy_policy') || label.includes('privacy')) {
    label = 'privacy_policy';
  }

  return `${siteName}_${label}_${websiteId}_${Date.now()}.txt`;
}

async function searchTosWithGoogle(website: string): Promise<string | null> {
  const apiKey = process.env.GOOGLE_API_KEY;
  const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;
  const query = `${website} terms of service`;

  try {
    const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
      timeout: 10_000,
      params: {
        key: apiKey,
        cx: searchEngineId,
        q: query,
        num: 1,
      },
    });

    if (response.data.items && response.data.items.length > 0) {
      return response.data.items[0].link;
    } else {
      console.warn('No ToS link found in Google search results for:', website);
      return null;
    }
  } catch (error) {
    if (error.response && error.response.status === 429) {
      console.error('Rate limit exceeded for Google Custom Search API:', error.message);
    } else {
      console.error('Error searching ToS with Google:', error.message);
    }
    return null;
  }
}


export async function crawlTos(websiteData: { websiteId: number; siteName: string; url: string }) {
  const { websiteId, siteName, url } = websiteData;
  let foundTerms = false;
  let hasSummary = false;
  let saving = Promise.resolve(false);
  let timedOut = false;

  console.log('Starting ToS crawling for URL:', url);
  // A queue of its own, so that crawls running side by side do not pick up each other's pages.
  const crawlConfig = new Configuration({ persistStorage: false });
  const requestQueue = await RequestQueue.open(null, { config: crawlConfig });
  let pageCount = 0;
  /** `rank` says what the link to a page promised. The website's own home page has none. */
  const addPage = async (pageUrl: string, rank?: number, maxPages = MAX_PAGES) => {
    if (pageCount < maxPages && isPublicUrl(pageUrl)) {
      const { wasAlreadyPresent } = await requestQueue.addRequest({ url: pageUrl, userData: { rank } });
      if (!wasAlreadyPresent) {
        pageCount++;
      }
    }
  };

  const proxy = await startPublicProxy();
  const crawler = new PlaywrightCrawler({
    launchContext: {
      launchOptions: {
        args: ['--force-webrtc-ip-handling-policy=disable_non_proxied_udp'],
        // Without this bypass rule the browser skips the proxy for loopback and link-local addresses.
        proxy: { bypass: '<-loopback>', server: proxy.url },
      },
    },
    // One page at a time, in queue order, so that the likely terms pages are read before the privacy policy.
    maxConcurrency: 1,
    maxRequestRetries: 1,
    preNavigationHooks: [({ page }) => closeWhenTooLarge(page)],
    requestQueue,
    requestHandlerTimeoutSecs: 60, // Corrected property name

    async requestHandler({ request, page }) {
      try {
        const linkRank: number | undefined = request.userData.rank;
        if (linkRank !== undefined) {
          console.log('Processing ToS page:', request.url);
          const pageTitle = await page.title();
          const textContent = await page.evaluate((max) => document.body.innerText.slice(0, max), MAX_TEXT_LENGTH);
    
          // Check if the page content contains common ToS keywords
          const tosKeywords = ['terms of service', 'terms and conditions', 'user agreement'];
          const isTosPage = tosKeywords.some(keyword => textContent.toLowerCase().includes(keyword));
    
          if (isTosPage) {
            // The last page saved is the one shown. So a privacy policy, or a page that only names the terms in
            // its footer, counts when there are no terms at all.
            const titleRank = rankTermsPage(pageTitle);
            if ((titleRank === OTHER ? linkRank : titleRank) === TERMS) {
              foundTerms = true;
            } else if (foundTerms || (await hasSavedTerms(websiteId))) {
              console.log('Not the terms of a website that has them, skipping:', request.url);
              return;
            }

            const processedContent = await processContent(textContent);
            const parsedContent = parseSummary(processedContent);
            if (!parsedContent) {
              console.error('No usable summary for:', request.url, processedContent);
              return;
            }

            // Once the time is up the visitor has been told that it failed, so nothing may be published.
            const filePath = timedOut ? null : await uploadText(generateFilename(request.url, pageTitle, websiteId), textContent);
            if (!filePath || timedOut) {
              return;
            }
            saving = insertTerms(websiteId, processedContent, request.url, filePath);
            if (await saving) {
              hasSummary = true;
              crawler.stop();
              console.log(`Saved ToS text content to ${filePath}`);
              await updateWebsiteData(websiteId, parsedContent, url, request.url, siteName, url);
            }
          } else {
            console.log('Page does not contain ToS content, skipping:', request.url);
          }
        } else {
          const pageTitle = await page.title();
          console.log(`Title of ${request.url}: ${pageTitle}`);
    
          // Filter out non-relevant pages based on URL patterns or keywords
          const nonRelevantKeywords = ['magazine', 'news', 'article', 'culture', 'dispatch', 'jpg', 'photos'];
          const isNonRelevantPage = nonRelevantKeywords.some(keyword => request.url.toLowerCase().includes(keyword));
    
          if (isNonRelevantPage) {
            console.log('Non-relevant page detected, skipping:', request.url);
            return;
          }
    
          const tosLinks = await page.$$eval('a', (anchors: Array<HTMLAnchorElement>) =>
            anchors.flatMap(({ href, textContent }) =>
              /terms|tos|privacy|user.?agreement/i.test(`${textContent} ${href}`) ? [{ href, text: textContent || '' }] : []
            )
          );
          for (const { href, rank } of sortTermsLinks(tosLinks)) {
            // Keeps one page free for the Google result.
            await addPage(href, rank, MAX_PAGES - 1);
          }
        }
      } catch (error) {
        console.error(`Error processing request ${request.url}:`, error.message);
      }
    }, 

    async failedRequestHandler({ request }) {
      console.error(`Request ${request.url} failed too many times.`);
    },
  }, crawlConfig);

  // Without this the second run throws our queue away and opens an empty one.
  const runOptions = { purgeRequestQueue: false };
  const crawl = async () => {
    await addPage(url);
    await crawler.run(undefined, runOptions);

    if (!hasSummary && !timedOut) {
      console.log('No ToS found through scraping, searching with Google');
      const tosUrl = await searchTosWithGoogle(url);
      if (tosUrl && !timedOut) {
        console.log('Found ToS URL through Google search:', tosUrl);
        await addPage(tosUrl, rankTermsPage(tosUrl, 'terms'));
        await crawler.run(undefined, runOptions);
      } else {
        console.log('No ToS URL found through Google search');
      }
    }
  };

  let timer: NodeJS.Timeout;
  const deadline = new Promise<void>((resolve) => {
    timer = setTimeout(() => {
      timedOut = true;
      console.error('Crawl took too long, stopping:', url);
      resolve();
    }, MAX_CRAWL_MS);
  });

  try {
    await Promise.race([crawl(), deadline]);
  } finally {
    clearTimeout(timer);
    proxy.close();
    if (timedOut) {
      void crawler.teardown().catch((error) => console.error('Error stopping the crawler:', error.message));
    }
  }

  // A save that was already on its way decides the answer. It gives up by itself after MAX_SAVE_MS.
  if (timedOut && (await saving)) {
    hasSummary = true;
  }
  if (timedOut && !hasSummary) {
    throw new Error(`Crawl took too long: ${url}`);
  }
  if (foundTerms && !hasSummary) {
    throw new Error(`Found the terms, but could not summarize or save them: ${url}`);
  }
}

/** Laying out one very long page can take gigabytes, so give up on it while it is still loading. */
async function closeWhenTooLarge(page: Page) {
  const session = await page.context().newCDPSession(page);
  const sizes = new Map<string, number>();
  session.on('Network.responseReceived', ({ requestId, type }) => {
    if (type === 'Document') {
      sizes.set(requestId, 0);
    }
  });
  session.on('Network.dataReceived', ({ dataLength, requestId }) => {
    if (!sizes.has(requestId)) {
      return;
    }
    const size = sizes.get(requestId) + dataLength;
    sizes.set(requestId, size);
    if (size > MAX_DOCUMENT_BYTES) {
      page.close().catch(() => {});
    }
  });
  await session.send('Network.enable');
}

function isPublicUrl(url: string): boolean {
  try {
    parsePublicUrl(url);
    return true;
  } catch {
    return false;
  }
}
