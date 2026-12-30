/**
 * Experiment 1.3: Node.js Event Loop Visualization
 * Demonstrates execution order across:
 *   1. Synchronous call stack
 *   2. Microtasks: process.nextTick() and Promise callbacks
 *   3. Macrotask phases: setTimeout(..., 0) (Timers) vs setImmediate() (Check)
 *   4. Same timers scheduled inside an I/O callback (fs.readFile)
 */

const fs = require('node:fs');

function visualizeTopLevel() {
  console.log('--- Phase A: Top-Level Execution Order ---');
  console.log('1. [Sync] Script start');

  setTimeout(() => {
    console.log('5. [Timers] setTimeout(..., 0) callback');
  }, 0);

  setImmediate(() => {
    console.log('6. [Check] setImmediate callback');
  });

  Promise.resolve().then(() => {
    console.log('4. [Microtask] Promise.then callback');
  });

  process.nextTick(() => {
    console.log('3. [nextTick] process.nextTick callback');
  });

  console.log('2. [Sync] Script end');
}

function visualizeInsideIO() {
  // Schedule slightly after Phase A completes so logs stay grouped cleanly
  setTimeout(() => {
    console.log('\n--- Phase B: Inside an I/O Callback (fs.readFile) ---');
    console.log('Note: Inside I/O, setImmediate ALWAYS runs before setTimeout(0).');

    fs.readFile(__filename, () => {
      console.log('A. [I/O Sync] Entered fs.readFile callback');

      setTimeout(() => {
        console.log('E. [I/O -> Timers] setTimeout(..., 0) inside I/O');
      }, 0);

      setImmediate(() => {
        console.log('D. [I/O -> Check] setImmediate inside I/O');
      });

      Promise.resolve().then(() => {
        console.log('C. [I/O -> Microtask] Promise.then inside I/O');
      });

      process.nextTick(() => {
        console.log('B. [I/O -> nextTick] process.nextTick inside I/O');
      });
    });
  }, 50);
}

if (require.main === module) {
  visualizeTopLevel();
  visualizeInsideIO();
}

module.exports = { visualizeTopLevel, visualizeInsideIO };
