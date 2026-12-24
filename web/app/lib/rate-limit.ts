// Counts requests per client in this process only. Each server instance keeps its own counts.
import type { IncomingHttpHeaders } from 'node:http';
import { isIPv6 } from 'node:net';

export function createRateLimiter({ limit, maxClients, windowMs }: { limit: number; maxClients: number; windowMs: number }) {
  // Every window has the same length, so the oldest entry is always the first to expire.
  const clients = new Map<string, { count: number; resetAt: number }>();

  /** Counts one request. Returns 0 when it is allowed, otherwise the seconds to wait. */
  return (client: string, now = Date.now()): number => {
    for (const [key, { resetAt }] of clients) {
      if (resetAt > now) {
        break;
      }
      clients.delete(key);
    }

    const entry = clients.get(client);
    if (!entry) {
      if (clients.size >= maxClients) {
        clients.delete(clients.keys().next().value);
      }
      clients.set(client, { count: 1, resetAt: now + windowMs });
      return 0;
    }
    if (entry.count >= limit) {
      return Math.ceil((entry.resetAt - now) / 1000);
    }
    entry.count++;
    return 0;
  };
}

/**
 * Vercel sets this header itself and replaces whatever the caller sent. Anywhere else a caller can invent
 * any forwarding header, so only the connection counts.
 */
export function getClient(req: { headers: IncomingHttpHeaders; socket: { remoteAddress?: string } }): string {
  const forwarded = process.env.VERCEL ? req.headers['x-vercel-forwarded-for'] : undefined;
  const address = String(forwarded ?? req.socket.remoteAddress).replace(/^::ffff:(?=\d+\.)/i, '');
  if (!isIPv6(address)) {
    return address;
  }
  // One IPv6 customer usually holds a whole /64, so count that as one client.
  const [head, tail = []] = address.split('::').map((part) => part.split(':').filter(Boolean));
  const zeros = Array.from({ length: 8 - head.length - tail.length }, () => '0');
  return [...head, ...zeros, ...tail].slice(0, 4).join(':');
}
