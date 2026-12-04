// 极简静态服务器：node serve.mjs → http://localhost:5173
// DEV=1 时附带 SSE 热刷新端点 /__dev，dev.mjs 调 /__reload 通知浏览器刷新。
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const PORT = Number(process.env.PORT || 5173);
const DEV = process.env.DEV === '1';
const clients = new Set();

createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);

  if (DEV && url === '/__dev') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('data: connected\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  if (DEV && url === '/__reload' && req.method === 'POST') {
    for (const c of clients) c.write('data: reload\n\n');
    res.writeHead(204); res.end(); return;
  }

  const file = join(ROOT, url === '/' ? 'index.html' : url);
  if (!existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  let body = readFileSync(file);
  if (DEV && file.endsWith('.html')) {
    body = body.toString('utf8').replace('</body>', '<script>new EventSource("/__dev").onmessage=()=>location.reload()</script></body>');
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(body);
}).listen(PORT, () => console.log('http://localhost:' + PORT));
