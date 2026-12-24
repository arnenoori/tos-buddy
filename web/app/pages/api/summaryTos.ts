import { NextApiRequest, NextApiResponse } from 'next';
import Cors from 'cors';
import type { Site } from '~/data/sites/types';
import { findSiteByUrl } from '~/lib/sites';

// Initialize CORS middleware
const cors = Cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'HEAD', 'POST', 'OPTIONS'], 
  allowedHeaders: ['*'], 
});

// Helper method to wait for a middleware to execute before continuing
async function runMiddleware(
  req: NextApiRequest,
  res: NextApiResponse,
  fn: (req: NextApiRequest, res: NextApiResponse, next: (result: unknown) => void) => void,
) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: unknown) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Run the CORS middleware
  await runMiddleware(req, res, cors);

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'GET, HEAD, POST, OPTIONS');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method not allowed' });
    return;
  }

  let site: Site | undefined;
  try {
    site = findSiteByUrl(String(req.body?.url ?? ''));
  } catch {
    res.status(400).json({ message: 'Invalid URL provided' });
    return;
  }

  if (!site) {
    res.status(404).json({ message: 'We have no summary for this website yet' });
    return;
  }

  // The extension shows these fields as they are. `page` is a path on this site, so links stay right when pages move.
  res.status(200).json({
    name: site.name,
    page: `/${encodeURIComponent(site.name)}`,
    readOn: site.readOn,
    risks: site.risks.map((risk) => risk.text),
    sections: [
      { text: site.dataCollection.text, title: 'What they collect' },
      { text: site.userRights.text, title: 'Your rights' },
      { text: site.liability.text, title: 'If something goes wrong' },
      { text: site.termination.text, title: 'Leaving' },
    ],
    verdict: site.verdict,
  });
}
