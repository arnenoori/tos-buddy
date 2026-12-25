import { afterEach, expect, test } from 'bun:test';
import { createRateLimiter, getClient } from './rate-limit';

test('allows the limit, then says how long to wait, then allows again', () => {
  const check = createRateLimiter({ limit: 2, maxClients: 10, windowMs: 60_000 });
  expect([check('a', 0), check('a', 1000), check('a', 20_000)]).toEqual([0, 0, 40]);
  expect(check('b', 20_000)).toBe(0);
  expect(check('a', 60_000)).toBe(0);
});

test('forgets the oldest client when full', () => {
  const check = createRateLimiter({ limit: 1, maxClients: 2, windowMs: 60_000 });
  check('a', 0);
  check('b', 1);
  check('c', 2);
  expect(check('c', 3)).toBeGreaterThan(0);
  expect(check('b', 3)).toBeGreaterThan(0);
  expect(check('a', 3)).toBe(0);
});

const request = (remoteAddress: string, headers = {}) => ({ headers, socket: { remoteAddress } });

const vercel = process.env.VERCEL;
afterEach(() => {
  if (vercel === undefined) {
    delete process.env.VERCEL;
  } else {
    process.env.VERCEL = vercel;
  }
});

test('trusts the forwarded address on Vercel only', () => {
  const forged = request('9.9.9.9', { 'x-forwarded-for': '1.1.1.1', 'x-vercel-forwarded-for': '2.2.2.2' });
  delete process.env.VERCEL;
  expect(getClient(forged)).toBe('9.9.9.9');
  process.env.VERCEL = '1';
  expect(getClient(forged)).toBe('2.2.2.2');
});

test('counts an IPv6 /64 as one client and a mapped IPv4 as itself', () => {
  delete process.env.VERCEL;
  expect(getClient(request('2a00:1450:4001:80b::200e'))).toBe('2a00:1450:4001:80b');
  expect(getClient(request('2a00:1450:4001:80b:1:2:3:4'))).toBe('2a00:1450:4001:80b');
  expect(getClient(request('2a00::1'))).toBe('2a00:0:0:0');
  expect(getClient(request('::ffff:9.9.9.9'))).toBe('9.9.9.9');
});
