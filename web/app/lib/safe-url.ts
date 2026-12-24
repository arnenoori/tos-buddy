// Keeps server-side requests away from anything that is not on the public internet.
import { lookup } from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import { BlockList, isIPv4 } from 'node:net';

const MAX_REDIRECTS = 5;
const MAX_BYTES = 512 * 1024;
const TIMEOUT_MS = 10_000;

const blockedIPv4 = new BlockList();
for (const [network, prefix] of [
  ['0.0.0.0', 8], // this network
  ['10.0.0.0', 8], // private
  ['100.64.0.0', 10], // carrier NAT, also cloud metadata
  ['127.0.0.0', 8], // loopback
  ['168.63.129.16', 32], // Azure platform address
  ['169.254.0.0', 16], // link-local and cloud metadata
  ['172.16.0.0', 12], // private
  ['192.0.0.0', 24], // reserved
  ['192.0.2.0', 24], // documentation
  ['192.88.99.0', 24], // 6to4 relays
  ['192.168.0.0', 16], // private
  ['198.18.0.0', 15], // benchmarking
  ['198.51.100.0', 24], // documentation
  ['203.0.113.0', 24], // documentation
  ['224.0.0.0', 4], // multicast
  ['240.0.0.0', 4], // reserved and broadcast
] as const) {
  blockedIPv4.addSubnet(network, prefix, 'ipv4');
}

// Only 2000::/3 is public. That leaves out loopback, private, link-local, multicast, IPv4-mapped and NAT64.
const publicIPv6 = new BlockList();
publicIPv6.addSubnet('2000::', 3, 'ipv6');

const blockedIPv6 = new BlockList();
for (const [network, prefix] of [
  ['2001::', 23], // Teredo and other special uses
  ['2001:db8::', 32], // documentation
  ['2002::', 16], // 6to4, which wraps an IPv4 address
  ['3fff::', 20], // documentation
] as const) {
  blockedIPv6.addSubnet(network, prefix, 'ipv6');
}

export function isPublicAddress(address: string): boolean {
  return isIPv4(address)
    ? !blockedIPv4.check(address, 'ipv4')
    : publicIPv6.check(address, 'ipv6') && !blockedIPv6.check(address, 'ipv6');
}

/**
 * Accepts http and https on their default ports, without credentials. URL turns spellings such as
 * 2130706433 or 0x7f.1 into plain IPv4. Names still need `resolvePublicAddress`.
 */
export function parsePublicUrl(input: string): URL {
  const url = new URL(input);
  const isAddress = isIPv4(url.hostname) || url.hostname.startsWith('[');
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.port ||
    url.username ||
    url.password ||
    (isAddress && !isPublicAddress(withoutBrackets(url.hostname)))
  ) {
    throw new Error(`Not a public web address: ${url.host}`);
  }
  return url;
}

/** Looks the name up once. Connect to the returned address, so that a second lookup cannot change it. */
export async function resolvePublicAddress(hostname: string): Promise<string> {
  const addresses = await lookup(withoutBrackets(hostname), { all: true, order: 'ipv4first' });
  if (addresses.length === 0 || !addresses.every(({ address }) => isPublicAddress(address))) {
    throw new Error(`Not a public web address: ${hostname}`);
  }
  return addresses[0].address;
}

function withoutBrackets(hostname: string): string {
  return hostname.replaceAll(/^\[|\]$/g, '');
}

export function send(url: URL, address: string, signal: AbortSignal): Promise<http.IncomingMessage> {
  return new Promise((resolve, reject) => {
    const options = {
      agent: false as const,
      headers: { accept: 'text/html', 'accept-encoding': 'identity', host: url.host, 'user-agent': 'tosbuddy' },
      host: address,
      path: url.pathname + url.search,
      port: url.port,
      signal,
    };
    const request =
      url.protocol === 'https:'
        ? // An empty server name for a bare address, which TLS does not allow as a name.
          https.get({ ...options, servername: address === withoutBrackets(url.hostname) ? '' : url.hostname }, resolve)
        : http.get(options, resolve);
    request.on('error', reject);
    // A 101 answer closes the request without a response or an error.
    request.on('close', () => reject(new Error('Connection closed without an answer')));
  });
}

/** Reads at most the first 512 KB of a public page, checking the address again at every redirect. */
export async function fetchPublicText(input: string, sendRequest = send): Promise<string> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let url = parsePublicUrl(input);

  for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects++) {
    const response = await sendRequest(url, await resolvePublicAddress(url.hostname), signal);
    const { statusCode = 0, headers } = response;

    if (statusCode >= 300 && statusCode < 400 && headers.location) {
      response.destroy();
      url = parsePublicUrl(new URL(headers.location, url).href);
      continue;
    }
    if (statusCode < 200 || statusCode >= 300) {
      response.destroy();
      throw new Error(`Request failed with status code ${statusCode}`);
    }

    const chunks: Array<Buffer> = [];
    let size = 0;
    for await (const chunk of response) {
      chunks.push(chunk);
      size += chunk.length;
      if (size >= MAX_BYTES) {
        break;
      }
    }
    return Buffer.concat(chunks).subarray(0, MAX_BYTES).toString('utf8');
  }
  throw new Error('Too many redirects');
}
