import './build.mjs';
import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { localBindings } from './local-storage.mjs';

const { default: worker } = await import('../dist/server/index.js');
const env = await localBindings('.data');
const port = Number(process.env.HMT_DEV_PORT || '4173');
const origin = 'http://127.0.0.1:' + port;
createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, origin);
    if (url.origin !== origin || incoming.headers.host !== new URL(origin).host) {
      outgoing.writeHead(400).end();
      return;
    }
    const headers = new Headers(incoming.headers);
    headers.set('oai-authenticated-user-id', 'local-admin');
    headers.set('oai-authenticated-user-email', env.ADMIN_EMAIL);
    const setup = { method: incoming.method, headers };
    if (!['GET', 'HEAD'].includes(incoming.method)) {
      setup.body = Readable.toWeb(incoming);
      setup.duplex = 'half';
    }
    const reply = await worker.fetch(new Request(url, setup), env);
    outgoing.writeHead(reply.status, Object.fromEntries(reply.headers));
    if (!reply.body || incoming.method === 'HEAD') outgoing.end();
    else Readable.fromWeb(reply.body).pipe(outgoing);
  } catch (error) {
    console.error(error);
    if (!outgoing.headersSent) outgoing.writeHead(500);
    outgoing.end();
  }
}).listen(port, '127.0.0.1', () => console.log('Local ' + origin));
