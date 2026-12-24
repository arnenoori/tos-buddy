// A local proxy for the crawler's browser that only connects to public addresses. Every request the browser
// makes passes through it, including redirects, frames and scripts, which request interception does not all see.
import { once } from 'node:events';
import http from 'node:http';
import net, { type AddressInfo } from 'node:net';
import { pipeline } from 'node:stream';
import { parsePublicUrl, resolvePublicAddress } from '~/lib/safe-url';

const ignoreError = () => {};

export async function startPublicProxy() {
  // Plain http requests arrive here with their full address.
  const server = http.createServer(async (req, res) => {
    try {
      const url = parsePublicUrl(req.url);
      if (url.protocol !== 'http:') {
        throw new Error('https must use CONNECT');
      }
      const address = await resolvePublicAddress(url.hostname);
      const upstream = http.request(
        {
          agent: false,
          headers: { ...req.headers, host: url.host },
          host: address,
          method: req.method,
          path: url.pathname + url.search,
        },
        (response) => {
          try {
            res.writeHead(response.statusCode, response.headers);
            pipeline(response, res, ignoreError);
          } catch {
            // The site sent a status or header that node refuses to pass on.
            res.destroy();
            response.destroy();
          }
        },
      );
      upstream.on('error', () => res.destroy());
      res.on('close', () => upstream.destroy());
      req.pipe(upstream);
    } catch {
      res.writeHead(403).end();
    }
  });

  // https and web sockets ask for a tunnel to host:port.
  server.on('connect', async (req, socket, head) => {
    socket.on('error', ignoreError);
    try {
      const { hostname, port } = new URL(`tunnel://${req.url}`);
      if (port !== '443' && port !== '80') {
        throw new Error('Only the default web ports');
      }
      const address = await resolvePublicAddress(parsePublicUrl(`https://${hostname}`).hostname);
      const upstream = net.connect(Number(port), address, () => {
        socket.write('HTTP/1.1 200 Connection established\r\n\r\n');
        upstream.write(head);
        pipeline(socket, upstream, ignoreError);
        pipeline(upstream, socket, ignoreError);
      });
      upstream.on('error', () => socket.destroy());
      socket.on('close', () => upstream.destroy());
    } catch {
      socket.end('HTTP/1.1 403 Forbidden\r\n\r\n');
    }
  });

  server.listen(0, '127.0.0.1');
  await once(server, 'listening');

  return {
    close: () => {
      server.close();
      server.closeAllConnections();
    },
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
  };
}
