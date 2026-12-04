const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const HOST = '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }

  if (urlPath === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (urlPath === '/api/clips') {
    const status = {};
    for (let i = 1; i <= 5; i++) {
      const p1 = path.join(ROOT, 'clips', `clip${i}.mp4`);
      const p2 = path.join(ROOT, 'assets', 'clips', `clip${i}.mp4`);
      status[i] = fs.existsSync(p1) ? `clips/clip${i}.mp4` : fs.existsSync(p2) ? `assets/clips/clip${i}.mp4` : null;
    }
    const body = JSON.stringify(status);
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
      'Cache-Control': 'no-store, must-revalidate',
    });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }

  const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.resolve(ROOT, relPath);

  if (!fullPath.startsWith(ROOT + path.sep) && fullPath !== path.join(ROOT, 'index.html')) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isMedia = ext === '.jpg' || ext === '.jpeg' || ext === '.mp4';
    const cacheControl = isMedia
      ? 'public, max-age=31536000, immutable'
      : 'no-store, must-revalidate';

    const range = req.headers.range;
    if (range && stats.size > 0) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match) {
        const start = match[1] ? Number(match[1]) : 0;
        const end = match[2] ? Math.min(Number(match[2]), stats.size - 1) : stats.size - 1;
        if (start <= end && start < stats.size) {
          res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stats.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': end - start + 1,
            'Content-Type': contentType,
            'Cache-Control': cacheControl,
          });
          if (req.method === 'HEAD') {
            res.end();
            return;
          }
          fs.createReadStream(fullPath, { start, end }).pipe(res);
          return;
        }
      }
      res.writeHead(416, { 'Content-Range': `bytes */${stats.size}` });
      res.end();
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Accept-Ranges': 'bytes',
      'Cache-Control': cacheControl,
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(fullPath).pipe(res);
  });
});

let currentPort = PORT;
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && currentPort !== 0) {
    currentPort = currentPort < PORT + 10 ? currentPort + 1 : 0;
    server.listen(currentPort, HOST);
  } else {
    throw err;
  }
});

server.listen(currentPort, HOST, () => {
  const addr = server.address();
  console.log(`Server running at http://${HOST}:${addr.port}`);
});
