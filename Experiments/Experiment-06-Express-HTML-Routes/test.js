/**
 * Automated tests verifying Experiment 6 Express HTML routes served via fs.
 */

const assert = require('node:assert/strict');
const { createApp } = require('./server');

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const checks = [
      { path: '/', expected: 'Welcome to the Express HTML Server' },
      { path: '/about', expected: 'About This Experiment' },
      { path: '/contact', expected: 'Contact Information' },
    ];

    for (const check of checks) {
      const res = await fetch(`${base}${check.path}`);
      assert.equal(res.status, 200);
      assert.match(res.headers.get('content-type'), /text\/html/);
      const html = await res.text();
      assert.ok(html.includes(check.expected), `Expected "${check.expected}" on ${check.path}`);
      console.log(`PASS: GET ${check.path} served expected HTML via fs`);
    }

    const cssRes = await fetch(`${base}/styles.css`);
    assert.equal(cssRes.status, 200);
    assert.match(cssRes.headers.get('content-type'), /text\/css/);
    console.log('PASS: GET /styles.css served stylesheet');

    const missing = await fetch(`${base}/unknown`);
    assert.equal(missing.status, 404);
    console.log('PASS: Unknown route returned 404 HTML page');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err.message);
  process.exitCode = 1;
});
