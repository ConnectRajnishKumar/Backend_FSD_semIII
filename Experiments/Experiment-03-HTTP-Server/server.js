/**
 * Experiment 3: Basic HTTP Server using Node.js Core http Module
 * Responds with "Hello World", appropriate HTTP status codes,
 * custom response headers, and basic request handling.
 */

const http = require('node:http');

const PORT = Number(process.env.PORT) || 3001;

/**
 * Creates the HTTP server instance (exported so automated tests can reuse it).
 */
function createAppServer() {
  return http.createServer((req, res) => {
    const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = requestUrl.pathname;

    // Common headers returned on every response
    const commonHeaders = {
      'X-Powered-By': 'Node.js Core HTTP',
      'X-Experiment': '03-HTTP-Server',
      'Cache-Control': 'no-store',
    };

    console.log(`[${new Date().toISOString()}] ${req.method} ${pathname}`);

    if (req.method === 'GET' && pathname === '/') {
      res.writeHead(200, {
        ...commonHeaders,
        'Content-Type': 'text/plain; charset=utf-8',
      });
      res.end('Hello World\n');
      return;
    }

    if (req.method === 'GET' && pathname === '/headers') {
      const responseHeaders = {
        ...commonHeaders,
        'Content-Type': 'application/json; charset=utf-8',
      };
      res.writeHead(200, responseHeaders);
      res.end(
        JSON.stringify(
          {
            message: 'Request and response headers summary',
            statusCode: 200,
            requestHeaders: req.headers,
            responseHeaders,
          },
          null,
          2
        )
      );
      return;
    }

    if (req.method === 'GET' && pathname === '/health') {
      res.writeHead(200, {
        ...commonHeaders,
        'Content-Type': 'application/json; charset=utf-8',
      });
      res.end(
        JSON.stringify({
          status: 'ok',
          uptimeSeconds: Math.round(process.uptime()),
          timestamp: new Date().toISOString(),
        })
      );
      return;
    }

    // Fallback for unsupported routes
    res.writeHead(404, {
      ...commonHeaders,
      'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(
      JSON.stringify({
        error: 'Not Found',
        message: `Route ${req.method} ${pathname} does not exist.`,
      })
    );
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, () => {
    console.log(`Experiment 03 HTTP Server running at http://localhost:${PORT}`);
    console.log('Available routes: GET /, GET /headers, GET /health');
  });
}

module.exports = { createAppServer };
