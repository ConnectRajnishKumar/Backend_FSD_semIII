/**
 * Experiment 2: Node.js File System (fs) Module Entry Point
 * Reads sample.txt, then runs both synchronous and asynchronous CRUD demos.
 */

const fs = require('node:fs/promises');
const path = require('node:path');
const { runSyncDemo } = require('./sync-operations');
const { runAsyncDemo } = require('./async-operations');

async function main() {
  const samplePath = path.join(__dirname, 'sample.txt');

  console.log('--- Reading Reference File (sample.txt) ---');
  const sampleContent = await fs.readFile(samplePath, 'utf8');
  console.log(sampleContent.trim());
  console.log('');

  runSyncDemo();
  await runAsyncDemo();

  console.log('\nAll File System CRUD demonstrations completed cleanly.');
}

main().catch((err) => {
  console.error('Experiment 02 failed:', err.message);
  process.exitCode = 1;
});
