/**
 * Experiment 2 (Part B): Asynchronous File System CRUD Operations
 * Demonstrates create, read, append/update, rename, and delete using fs/promises.
 */

const fs = require('node:fs/promises');
const path = require('node:path');

async function safeUnlink(filePath) {
  try {
    await fs.unlink(filePath);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
}

async function runAsyncDemo() {
  const workFile = path.join(__dirname, 'demo-async.txt');
  const renamedFile = path.join(__dirname, 'demo-async-renamed.txt');

  console.log('\n=== Asynchronous fs/promises CRUD Operations ===');

  try {
    // 1. CREATE
    await fs.writeFile(workFile, 'Line 1: File created asynchronously.\n', 'utf8');
    console.log('[CREATE] Created:', path.basename(workFile));

    // 2. READ
    const initialContent = await fs.readFile(workFile, 'utf8');
    console.log('[READ] Initial content:\n' + initialContent.trim());

    // 3. UPDATE (APPEND)
    await fs.appendFile(workFile, 'Line 2: Content appended asynchronously.\n', 'utf8');
    const updatedContent = await fs.readFile(workFile, 'utf8');
    console.log('[UPDATE] Updated content:\n' + updatedContent.trim());

    // 4. RENAME
    await fs.rename(workFile, renamedFile);
    console.log(`[RENAME] ${path.basename(workFile)} -> ${path.basename(renamedFile)}`);

    // 5. INSPECT (stat)
    const stats = await fs.stat(renamedFile);
    console.log(`[STAT] File size: ${stats.size} bytes`);

    // 6. DELETE
    await fs.unlink(renamedFile);
    console.log('[DELETE] Removed:', path.basename(renamedFile));
  } catch (error) {
    console.error('[Async Error]', error.message);
    await safeUnlink(workFile);
    await safeUnlink(renamedFile);
    throw error;
  }
}

if (require.main === module) {
  runAsyncDemo();
}

module.exports = { runAsyncDemo };
