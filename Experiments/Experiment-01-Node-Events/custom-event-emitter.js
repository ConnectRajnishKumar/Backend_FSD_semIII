/**
 * Experiment 1.1: Custom EventEmitter in Node.js
 * Demonstrates creating a custom class extending EventEmitter
 * to trigger "greet", "info", and "exit" events, plus once(), off(),
 * and error event handling.
 */

const EventEmitter = require('node:events');

class AppEmitter extends EventEmitter {
  constructor(appName) {
    super();
    this.appName = appName;
    this.greetCount = 0;
  }

  /**
   * Triggers the "greet" event with user details.
   * @param {string} userName - Name of the user to greet.
   */
  greet(userName) {
    this.greetCount += 1;
    this.emit('greet', {
      user: userName,
      app: this.appName,
      count: this.greetCount,
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Triggers the "exit" event with an exit code and reason.
   * @param {number} code - Exit status code.
   * @param {string} reason - Human-readable reason for exit.
   */
  shutdown(code = 0, reason = 'Normal termination') {
    this.emit('exit', {
      app: this.appName,
      code,
      reason,
      totalGreetings: this.greetCount,
    });
  }
}

function runDemo() {
  const emitter = new AppEmitter('FSD-Workshop-App');

  // One-time listener: runs only on the first "greet" event
  emitter.once('greet', () => {
    console.log('[once] Welcome! This initialization message runs only once.');
  });

  // Persistent listener for "greet"
  const greetLogger = ({ user, app, count, timestamp }) => {
    console.log(`[greet #${count}] Hello, ${user}! Welcome to ${app} (${timestamp})`);
  };
  emitter.on('greet', greetLogger);

  // Listener for "exit"
  emitter.on('exit', ({ app, code, reason, totalGreetings }) => {
    console.log(
      `[exit] ${app} exiting with code ${code} (${reason}). Total greetings: ${totalGreetings}`
    );
  });

  // Always attach an "error" listener so emitted errors do not crash the process
  emitter.on('error', (err) => {
    console.error(`[error] Handled error safely: ${err.message}`);
  });

  console.log('--- Custom EventEmitter Demo ---');
  emitter.greet('Rajnish');
  emitter.greet('Aarav');

  // Demonstrate removing a listener dynamically
  console.log(`Active "greet" listeners before removal: ${emitter.listenerCount('greet')}`);
  emitter.off('greet', greetLogger);
  console.log(`Active "greet" listeners after removal: ${emitter.listenerCount('greet')}`);

  // No greetLogger output for this call
  emitter.greet('Priya');

  // Demonstrate safe error emission
  emitter.emit('error', new Error('Simulated recoverable warning'));

  // Trigger exit event
  emitter.shutdown(0, 'Demo completed successfully');
}

if (require.main === module) {
  runDemo();
}

module.exports = { AppEmitter, runDemo };
