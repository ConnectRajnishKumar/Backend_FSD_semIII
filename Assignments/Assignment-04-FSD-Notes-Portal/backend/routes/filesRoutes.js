const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const FILES_DIR = path.resolve(__dirname, '..', 'files');

const NOTE_DESCRIPTIONS = {
  'FSD-Node.pdf': {
    title: 'Node.js & Express Fundamentals',
    category: 'Backend',
    description: 'Sample placeholder PDF for Node.js runtime, modules, HTTP, and Express notes.'
  },
  'React-Notes.pdf': {
    title: 'React.js & Hooks Guide',
    category: 'Frontend',
    description: 'Sample placeholder PDF for components, state, props, useState, and rendering.'
  },
  'JavaScript-Notes.pdf': {
    title: 'Modern JavaScript (ES6+)',
    category: 'Language',
    description: 'Sample placeholder PDF for ES6+ syntax, promises, async/await, and array methods.'
  }
};

function resolveSafeFilePath(requestedName) {
  if (!requestedName || typeof requestedName !== 'string') return null;

  // Reject encoded or raw directory traversal attempts explicitly
  if (
    requestedName.includes('..') ||
    requestedName.includes('/') ||
    requestedName.includes('\\') ||
    requestedName.includes('\0')
  ) {
    return null;
  }

  const safeName = path.basename(requestedName);
  const fullPath = path.resolve(FILES_DIR, safeName);

  // Ensure resolved path remains strictly inside FILES_DIR
  if (!fullPath.startsWith(FILES_DIR + path.sep)) {
    return null;
  }

  return { safeName, fullPath };
}

router.get('/api/files', (req, res) => {
  try {
    if (!fs.existsSync(FILES_DIR)) {
      return res.json({ count: 0, files: [] });
    }

    const entries = fs
      .readdirSync(FILES_DIR, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
      .map((entry) => {
        const stats = fs.statSync(path.join(FILES_DIR, entry.name));
        const meta = NOTE_DESCRIPTIONS[entry.name] || {
          title: entry.name.replace(/\.pdf$/i, '').replace(/[-_]+/g, ' '),
          category: 'Notes',
          description: 'Uploaded PDF document available for download.'
        };
        return {
          name: entry.name,
          title: meta.title,
          category: meta.category,
          description: meta.description,
          sizeBytes: stats.size,
          updatedAt: stats.mtime.toISOString(),
          isSample: Boolean(NOTE_DESCRIPTIONS[entry.name]),
          downloadUrl: `/files/${encodeURIComponent(entry.name)}`
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));

    return res.json({ count: entries.length, files: entries });
  } catch (err) {
    console.error('Failed to read files directory:', err);
    return res.status(500).json({ message: 'Unable to list available notes.' });
  }
});

router.get('/files/:file', (req, res) => {
  const resolved = resolveSafeFilePath(req.params.file);

  if (!resolved) {
    return res.status(400).send('Invalid file name');
  }

  if (!fs.existsSync(resolved.fullPath) || !fs.statSync(resolved.fullPath).isFile()) {
    return res.status(404).send('File not found');
  }

  return res.download(resolved.fullPath, resolved.safeName, (err) => {
    if (err && !res.headersSent) {
      res.status(err.statusCode === 404 ? 404 : 500).send('File not found');
    }
  });
});

module.exports = { router, FILES_DIR, resolveSafeFilePath };
