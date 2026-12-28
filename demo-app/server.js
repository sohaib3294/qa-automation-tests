// Zero-dependency static server so the test suite runs anywhere with Node.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = process.env.PORT || 4173;

const server = http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0];
  // SPA fallback: app routes like /dashboard have no file extension and
  // must serve index.html, otherwise reloading on the dashboard 404s.
  // Real file requests (with an extension) still 404 when missing.
  const isAppRoute = !path.extname(urlPath);
  const filePath = isAppRoute
    ? path.join(root, 'index.html')
    : path.join(root, path.normalize(urlPath));
  if (!filePath.startsWith(root)) {
    res.writeHead(403); return res.end('Forbidden');
  }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Demo app running at http://127.0.0.1:${port}`);
});
