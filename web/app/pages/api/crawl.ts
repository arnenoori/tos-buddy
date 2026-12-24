// api/crawl.ts
// Handles the main crawling functionality, orchestrating the different parts of the API.
import { PlaywrightCrawler, RequestQueue } from 'crawlee';
import axios from 'axios';
import { randomUUID } from 'node:crypto';
import { processContent } from '~/lib/summarization';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { WebsiteRow } from '~/types/websites';

config();

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

async function saveToTextFile(filename: string, content: string, processedContent: string, websiteId: number, tosUrl: string): Promise<boolean> {
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('terms_of_service')
    .upload(filename, content, {
      cacheControl: '3600',
      upsert: true
    });

  if (uploadError) {
    console.error('Error uploading ToS file to Supabase Storage:', uploadError.message);
    return false;
  }

  console.log('ToS file uploaded to Supabase Storage:', uploadData);

  const { data, error } = await supabase
    .from('terms_of_service')
    .insert([
      {
        website_id: websiteId,
        simplified_content: processedContent,
        tos_url: tosUrl,
        file_path: uploadData.path, // Corrected property name
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        version: 1 // Assuming versioning starts at 1, adjust accordingly
      }
    ]);

  if (error) {
    console.error('Error inserting ToS data into Supabase:', error.message);
    return false;
  }

  console.log('ToS data inserted into Supabase:', data);
  return true;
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
    const response = await axios.get(initialUrl);
    const html = response.data;
    const titleMatch = html.match(/<title>(.*?)<\/title>/i);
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
    .select()
    .single();

  if (insertError) {
    console.error('Error inserting website into Supabase:', insertError.message, insertError);
    return null;
  }

  const insertedRow = insertedData as WebsiteRow;
  return { websiteId: insertedRow.id, siteName: insertedRow.site_name };
}

/** The summary as data, or null when the answer was empty, cut off or not a summary at all. */
function parseSummary(text: string): { category?: string; summary?: string } | null {
  try {
    const parsed = JSON.parse(text.replace(/^json\s*/, ''));
    return parsed?.summary ? parsed : null;
  } catch {
    return null;
  }
}

/** Whether an earlier visit already left a summary for someone to check. */
export async function hasStoredSummary(websiteId: number): Promise<boolean> {
  const { data } = await supabase
    .from('terms_of_service')
    .select('simplified_content')
    .eq('website_id', websiteId);
  return (data ?? []).some((row) => parseSummary(String(row.simplified_content ?? '')));
}

function splitCamelCase(str: string): string {
  return str.split(/(?=[A-Z])/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

export default async function handler(req, res) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  const websiteData = await getWebsiteData(url);

  if (!websiteData) {
    return res.status(500).json({ error: 'Failed to process the website data' });
  }

  // Further processing logic here...

  res.status(200).json({ message: 'Website data processed successfully', websiteData });
}

  async function updateWebsiteData(websiteId: number, parsedContent: { category?: string; summary?: string }, initialUrl: string, requestUrl: string, siteName: string, normalizedUrl: string) {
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

// Function to generate filename based on website name and document title
function generateFilename(urlString: string, pageTitle: string): string {
  const urlObj = new URL(urlString);
  const domainParts = urlObj.hostname.replace(/^(www\.)?/, '').split('.');
  const siteName = domainParts.length > 2 ? domainParts.at(-2) : domainParts[0];

  let label = pageTitle.split(' – ')[0].toLowerCase().replaceAll(/[^a-z0-9]+/g, '_').replaceAll(/(^_+|_+$)/g, '');

  if (label.includes('terms_of_service') || label.includes('terms')) {
    label = 'tos';
  } else if (label.includes('privacy_policy') || label.includes('privacy')) {
    label = 'privacy_policy';
  }

  return `${siteName}_${label}.txt`;
}

async function searchTosWithGoogle(website: string): Promise<string | null> {
  const apiKey = process.env.GOOGLE_API_KEY;
  const searchEngineId = process.env.GOOGLE_SEARCH_ENGINE_ID;
  const query = `${website} terms of service`;

  try {
    const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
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


/** Returns whether a summary was saved. */
export async function crawlTos(websiteData: { websiteId: number; siteName: string; url: string }): Promise<boolean> {
  const { websiteId, siteName, url } = websiteData;
  let hasSummary = false;

  console.log('Starting ToS crawling for URL:', url);
  // A queue of its own: the shared one remembers earlier visits and mixes up crawls that run at the same time.
  const requestQueue = await RequestQueue.open(randomUUID());

  const crawler = new PlaywrightCrawler({
    requestQueue,
    requestHandlerTimeoutSecs: 60, // Corrected property name

    async requestHandler({ request, page, enqueueLinks }) {
      try {
        if (request.userData.isTosPage) {
          console.log('Processing ToS page:', request.url);
          const pageTitle = await page.title();
          const textContent = await page.evaluate(() => document.body.innerText);
    
          // Check if the page content contains common ToS keywords
          const tosKeywords = ['terms of service', 'terms and conditions', 'user agreement'];
          const isTosPage = tosKeywords.some(keyword => textContent.toLowerCase().includes(keyword));
    
          if (isTosPage) {
            const processedContent = await processContent(textContent);
            const summary = parseSummary(processedContent);
            if (!summary) {
              console.error('No usable summary for', request.url);
              return;
            }

            const filename = `${websiteId}_${generateFilename(request.url, pageTitle)}`;
            if (await saveToTextFile(filename, textContent, processedContent, websiteId, request.url)) {
              hasSummary = true;
              await updateWebsiteData(websiteId, summary, url, request.url, siteName, url);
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
            anchors.flatMap((a) =>
              /terms|tos|privacy/i.test(a.textContent || '') || /terms|tos|privacy/i.test(a.href || '')
                ? [a.href]
                : [],
            )
          );
          for (const link of tosLinks) {
            await requestQueue.addRequest({ url: link, userData: { isTosPage: true } });
          }
        }
      } catch (error) {
        console.error(`Error processing request ${request.url}:`, error.message);
      }
    }, 

    async failedRequestHandler({ request }) {
      console.error(`Request ${request.url} failed too many times.`);
    },
  });

  try {
    await requestQueue.addRequest({ url, userData: { isTosPage: false } });
    await crawler.run();

    if (!hasSummary) {
      console.log('No ToS found through scraping, searching with Google');
      const tosUrl = await searchTosWithGoogle(url);
      if (tosUrl) {
        console.log('Found ToS URL through Google search:', tosUrl);
        await requestQueue.addRequest({ url: tosUrl, userData: { isTosPage: true } });
        await crawler.run();
      } else {
        console.log('No ToS URL found through Google search');
      }
    }
  } finally {
    await requestQueue.drop();
  }

  return hasSummary;
}
