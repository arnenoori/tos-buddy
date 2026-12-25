import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { once } from 'node:events';
import http from 'node:http';
import { type AddressInfo, createServer } from 'node:net';
import { fetchPublicText, isPublicAddress, parsePublicUrl, resolvePublicAddress, send } from './safe-url';

test.each([
  '0.0.0.0', '10.1.2.3', '100.64.0.1', '100.100.100.200', '127.0.0.1', '168.63.129.16', '169.254.169.254',
  '172.31.255.255', '192.168.1.1', '198.18.0.1', '224.0.0.1', '255.255.255.255',
  '::', '::1', '::ffff:127.0.0.1', '::ffff:8.8.8.8', '64:ff9b::7f00:1', '64:ff9b:1::1', '2001::1', '2001:db8::1',
  '2002:7f00:1::', 'fc00::1', 'fd00:ec2::254', 'fe80::1', 'fe80::1%eth0', 'ff02::1', 'not an address',
])('%s is not public', (address) => {
  expect(isPublicAddress(address)).toBe(false);
});

test.each(['1.1.1.1', '100.128.0.1', '172.32.0.1', '192.0.1.1', '2606:4700:4700::1111', '2a00:1450:4001::1'])(
  '%s is public',
  (address) => {
    expect(isPublicAddress(address)).toBe(true);
  },
);

test.each([
  'http://127.0.0.1', 'http://127.1', 'http://2130706433', 'http://0x7f000001', 'http://0177.0.0.1', 'http://0',
  'http://[::1]', 'http://[::ffff:127.0.0.1]', 'http://[::127.0.0.1]', 'http://169.254.169.254/latest/meta-data',
  'http://user:pw@example.com', 'http://example.com:8080', 'https://example.com:80', 'ftp://example.com',
  'file:///etc/passwd', 'javascript:alert(1)', '',
])('refuses %s', (url) => {
  expect(() => parsePublicUrl(url)).toThrow();
});

test('accepts ordinary addresses', () => {
  expect(parsePublicUrl('https://example.com:443/terms?a=1').href).toBe('https://example.com/terms?a=1');
  expect(parsePublicUrl('http://1.1.1.1').hostname).toBe('1.1.1.1');
});

test('refuses a name that points to a private address', async () => {
  await expect(resolvePublicAddress('localhost')).rejects.toThrow('Not a public web address');
});

describe('fetchPublicText', () => {
  const visited: Array<string> = [];
  let server: http.Server;

  // Public addresses are answered by this local server, so nothing leaves the machine.
  const sendLocally = (url: URL, address: string, signal: AbortSignal) => {
    visited.push(`${url.href} at ${address}`);
    return new Promise<http.IncomingMessage>((resolve, reject) => {
      const { port } = server.address() as AddressInfo;
      http.get({ host: '127.0.0.1', path: url.pathname, port, signal }, resolve).on('error', reject);
    });
  };

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      const redirects = {
        '/loop': '/loop',
        '/moved': 'http://1.0.0.1/page',
        '/to-localhost': 'http://localhost/admin',
        '/to-metadata': 'http://169.254.169.254/latest/meta-data',
      };
      if (redirects[req.url]) {
        res.writeHead(302, { location: redirects[req.url] }).end();
      } else if (req.url === '/missing') {
        res.writeHead(404).end();
      } else {
        res.end(req.url === '/big' ? 'x'.repeat(2_000_000) : '<title>Page</title>');
      }
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  });
  afterAll(() => {
    server.close();
  });

  test('follows a redirect to another public address', async () => {
    visited.length = 0;
    expect(await fetchPublicText('http://1.1.1.1/moved', sendLocally)).toBe('<title>Page</title>');
    expect(visited).toEqual(['http://1.1.1.1/moved at 1.1.1.1', 'http://1.0.0.1/page at 1.0.0.1']);
  });

  test.each(['/to-metadata', '/to-localhost'])('stops before a redirect %s', async (path) => {
    visited.length = 0;
    await expect(fetchPublicText(`http://1.1.1.1${path}`, sendLocally)).rejects.toThrow('Not a public web address');
    expect(visited).toHaveLength(1);
  });

  test('gives up on a redirect loop and on an error status', async () => {
    await expect(fetchPublicText('http://1.1.1.1/loop', sendLocally)).rejects.toThrow('Too many redirects');
    await expect(fetchPublicText('http://1.1.1.1/missing', sendLocally)).rejects.toThrow('404');
  });

  test('stops reading a large page', async () => {
    expect(await fetchPublicText('http://1.1.1.1/big', sendLocally)).toHaveLength(512 * 1024);
  });
});

test('gives up when a website switches protocols instead of answering', async () => {
  const server = createServer((socket) => {
    socket.on('error', () => {});
    socket.once('data', () =>
      socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: upgrade\r\n\r\n'),
    );
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address() as AddressInfo;

  try {
    const answer = send(new URL(`http://127.0.0.1:${port}`), '127.0.0.1', AbortSignal.timeout(500));
    await expect(Promise.race([answer, Bun.sleep(1500).then(() => 'still waiting')])).rejects.toThrow();
  } finally {
    server.close();
  }
});
