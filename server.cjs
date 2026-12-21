const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8']
};
const port = Number(process.argv[2] || process.env.PORT || 8000);
const host = process.argv.includes('--lan') ? '0.0.0.0' : '127.0.0.1';
http.createServer((req, res) => {
  const entry = files[new URL(req.url, 'http://localhost').pathname];
  if (!entry || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end('Not found');
    return;
  }
  fs.readFile(path.join(__dirname, entry[0]), (error, data) => {
    if (error) { res.writeHead(500).end('Unable to read file'); return; }
    res.writeHead(200, {'Content-Type': entry[1]});
    res.end(req.method === 'HEAD' ? undefined : data);
  });
}).listen(port, host, () => console.log('Listening on ' + host + ':' + port));
