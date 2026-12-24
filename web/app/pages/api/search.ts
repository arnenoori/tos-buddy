import { NextApiRequest, NextApiResponse } from 'next';
import { sites, toCard } from '~/lib/sites';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { query } = req.query;
  if (typeof query !== 'string') {
    res.status(400).json({ error: 'Invalid search query' });
    return;
  }

  const wanted = query.trim().toLowerCase();
  const found = sites.filter((site) => site.name.toLowerCase().includes(wanted)).slice(0, 5);
  res.status(200).json(found.map((site) => toCard(site)));
}
