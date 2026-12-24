import { expect, test } from 'bun:test';
import { once } from 'node:events';
import net from 'node:net';
import { startPublicProxy } from './public-proxy';

test.each([
  'GET http://127.0.0.1/ HTTP/1.1',
  'GET http://169.254.169.254/latest/meta-data HTTP/1.1',
  'GET http://localhost/ HTTP/1.1',
  'CONNECT 127.0.0.1:443 HTTP/1.1',
  'CONNECT [::1]:443 HTTP/1.1',
  'CONNECT localhost:443 HTTP/1.1',
  'CONNECT 1.1.1.1:22 HTTP/1.1',
])('the browser proxy refuses %s', async (line) => {
  const proxy = await startPublicProxy();
  const socket = net.connect(Number(new URL(proxy.url).port), '127.0.0.1');
  socket.write(`${line}\r\nHost: x\r\n\r\n`);
  const [reply] = await once(socket, 'data');
  expect(String(reply)).toStartWith('HTTP/1.1 403');
  socket.destroy();
  proxy.close();
});
