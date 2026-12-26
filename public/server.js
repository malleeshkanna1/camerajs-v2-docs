import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4400);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2'
};

http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    return response.end('Method not allowed');
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400);
    return response.end('Bad request');
  }

  const file = path.resolve(root, `.${pathname}`);
  if (file !== root && !file.startsWith(root + path.sep)) {
    response.writeHead(403);
    return response.end('Forbidden');
  }

  fs.stat(file, (error, info) => {
    let target = error ? null : info.isDirectory() ? path.join(file, 'index.html') : file;
    if (!target && !path.extname(pathname)) target = path.join(root, 'index.html');
    if (!target) {
      response.writeHead(404);
      return response.end('Not found');
    }

    fs.stat(target, (targetError, targetInfo) => {
      if (targetError || !targetInfo.isFile()) {
        response.writeHead(404);
        return response.end('Not found');
      }

      response.writeHead(200, {
        'Content-Length': targetInfo.size,
        'Content-Type': types[path.extname(target).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff'
      });
      if (request.method === 'HEAD') return response.end();
      fs.createReadStream(target).pipe(response);
    });
  });
}).listen(port, '0.0.0.0', () => {
  console.log(`Camera V2 server running at http://localhost:${port}`);
});
