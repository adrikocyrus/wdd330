const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const TMDB_API_KEY = process.env.TMDB_API_KEY || 'bab5cdade4d80c5fa375304586194a35';

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.mjs': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function fetchHttpsJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { family: 4 }, (apiRes) => {
      let body = '';
      apiRes.on('data', (chunk) => (body += chunk));
      apiRes.on('end', () => resolve({ status: apiRes.statusCode, body }));
    }).on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.url.startsWith('/api/tmdb/')) {
    const tmdbPath = req.url.replace('/api/tmdb', '');
    const separator = tmdbPath.includes('?') ? '&' : '?';
    const targetUrl = `https://themoviedb.org{tmdbPath}${separator}api_key=${TMDB_API_KEY}`;

    try {
      const { status, body } = await fetchHttpsJson(targetUrl);
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(body);
    } catch (err) {
      console.error('TMDB Proxy Error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  let cleanUrl = req.url.split('?')[0];
  if (cleanUrl.endsWith('/')) cleanUrl += 'index.html';
  const filePath = path.join(__dirname, cleanUrl);
  const ext = path.extname(filePath);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'text/plain' });
    res.end(content);
  });
});

server.listen(PORT, () => console.log(`CinePick running on port ${PORT}`));