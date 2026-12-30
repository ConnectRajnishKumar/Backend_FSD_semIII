const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../server');
const { resolveSafeFilePath } = require('../routes/filesRoutes');

describe('Assignment 04 - Notes Portal Backend', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('lists all three sample PDF notes at GET /api/files', async () => {
    const res = await fetch(`${baseUrl}/api/files`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.count, 3);
    const names = body.files.map((f) => f.name);
    assert.deepEqual(names, ['FSD-Node.pdf', 'JavaScript-Notes.pdf', 'React-Notes.pdf']);
    assert.ok(body.files.every((f) => f.isSample === true && f.sizeBytes > 0));
  });

  it('downloads FSD-Node.pdf as a valid PDF attachment', async () => {
    const res = await fetch(`${baseUrl}/files/FSD-Node.pdf`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-disposition') || '', /attachment.*FSD-Node\.pdf/i);
    const text = await res.text();
    assert.ok(text.startsWith('%PDF-1.4'));
    assert.match(text, /SAMPLE PLACEHOLDER DOCUMENT/);
  });

  it('downloads React-Notes.pdf and JavaScript-Notes.pdf', async () => {
    for (const file of ['React-Notes.pdf', 'JavaScript-Notes.pdf']) {
      const res = await fetch(`${baseUrl}/files/${file}`);
      assert.equal(res.status, 200);
      const text = await res.text();
      assert.ok(text.startsWith('%PDF-1.4'));
    }
  });

  it('returns 404 when requested file does not exist', async () => {
    const res = await fetch(`${baseUrl}/files/NonExistent-Notes.pdf`);
    assert.equal(res.status, 404);
    const text = await res.text();
    assert.equal(text, 'File not found');
  });

  it('blocks unsafe path traversal attempts', async () => {
    const res = await fetch(`${baseUrl}/files/${encodeURIComponent('../package.json')}`);
    assert.equal(res.status, 400);
    assert.equal(resolveSafeFilePath('..\\secret.env'), null);
    assert.equal(resolveSafeFilePath('sub/file.pdf'), null);
    assert.equal(resolveSafeFilePath('file\0.pdf'), null);
  });

  it('returns health check status', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
  });
});
