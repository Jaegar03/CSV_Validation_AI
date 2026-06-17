const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;
const server = http.createServer((req, res) => {
  // Decode URL to handle spaces, etc.
  const decodedUrl = decodeURIComponent(req.url);
  const filePath = path.join(__dirname, decodedUrl === '/' ? 'index.html' : decodedUrl);
  
  // Security check: ensure the path is within the workspace directory
  if (!filePath.startsWith(__dirname)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  const ext = path.extname(filePath);
  let contentType = 'text/html';
  if (ext === '.css') contentType = 'text/css';
  else if (ext === '.js') contentType = 'text/javascript';
  else if (ext === '.csv') contentType = 'text/csv';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.end('Not Found');
    } else {
      res.setHeader('Content-Type', contentType);
      res.end(data);
    }
  });
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
