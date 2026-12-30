/**
 * Experiment 2 (Part A): Synchronous File System CRUD Operations
 * Demonstrates create, read, append/update, rename, and delete using fs.*Sync.
 */

const fs = require('node:fs');
const path = require('node:path');

function runSyncDemo() {
  const workFile = path.join(__dirname, 'demo-sync.txt');
  const renamedFile = path.join(__dirname, 'demo-sync-renamed.txt');

  console.log('=== Synchronous fs CRUD Operations ===');

  try {
    // 1. CREATE
    fs.writeFileSync(workFile, 'Line 1: File created synchronously.\n', 'utf8');
    console.log('[CREATE] Created:', path.basename(workFile));

    // 2. READ
    const initialContent = fs.readFileSync(workFile, 'utf8');
    console.log('[READ] Initial content:\n' + initialContent.trim());

    // 3. UPDATE (APPEND)
    fs.appendFileSync(workFile, 'Line 2: Content appended synchronously.\n', 'utf8');
    const updatedContent = fs.readFileSync(workFile, 'utf8');
    console.log('[UPDATE] Updated content:\n' + updatedContent.trim());

    // 4. RENAME
    fs.renameSync(workFile, renamedFile);
    console.log(`[RENAME] ${path.basename(workFile)} -> ${path.basename(renamedFile)}`);

    // 5. INSPECT (stat)
    const stats = fs.statSync(renamedFile);
    console.log(`[STAT] File size: ${stats.size} bytes`);

    // 6. DELETE
    fs.unlinkSync(renamedFile);
    console.log('[DELETE] Removed:', path.basename(renamedFile));
  } catch (error) {
    console.error('[Sync Error]', error.message);
    // Clean up temporary files if anything failed mid-run
    if (fs.existsSync(workFile)) fs.unlinkSync(workFile);
    if (fs.existsSync(renamedFile)) fs.unlinkSync(renamedFile);
    throw error;
  }
}

if (require.main === module) {
  runSyncDemo();
}

module.exports = { runSyncDemo };
