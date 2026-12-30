/**
 * Experiment 1.2: Simulating DOM-like Event Handling in Node.js
 * Implements a lightweight DOMElement class backed by Node's EventEmitter
 * supporting addEventListener, removeEventListener, and dispatchEvent.
 */

const EventEmitter = require('node:events');

class DOMEvent {
  constructor(type, target, detail = {}) {
    this.type = type;
    this.target = target;
    this.detail = detail;
    this.timestamp = Date.now();
    this.defaultPrevented = false;
  }

  preventDefault() {
    this.defaultPrevented = true;
  }
}

class DOMElement {
  constructor(tagName, id) {
    this.tagName = tagName.toLowerCase();
    this.id = id;
    this._emitter = new EventEmitter();
  }

  addEventListener(eventType, handler) {
    this._emitter.on(eventType, handler);
  }

  removeEventListener(eventType, handler) {
    this._emitter.off(eventType, handler);
  }

  dispatchEvent(eventType, detail = {}) {
    const event = new DOMEvent(eventType, this, detail);
    console.log(`\n[dispatch] <${this.tagName} id="${this.id}"> fired "${eventType}"`);
    this._emitter.emit(eventType, event);
    return event;
  }
}

function runDemo() {
  console.log('--- DOM-like Event Simulation in Node.js ---');

  const submitButton = new DOMElement('button', 'submit-btn');
  const nameInput = new DOMElement('input', 'student-name');
  const registrationForm = new DOMElement('form', 'student-form');

  // Register listeners similar to browser DOM APIs
  const onClickLog = (event) => {
    console.log(`  [handler 1] Clicked #${event.target.id} at ${event.timestamp}`);
  };

  submitButton.addEventListener('click', onClickLog);
  submitButton.addEventListener('click', (event) => {
    console.log(`  [handler 2] Button label: "${event.detail.label}"`);
  });

  nameInput.addEventListener('input', (event) => {
    console.log(`  [input] #${event.target.id} value changed to "${event.detail.value}"`);
  });

  registrationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log(
      `  [submit] Form #${event.target.id} submitted with student "${event.detail.name}" (defaultPrevented=${event.defaultPrevented})`
    );
  });

  // Simulate user interactions
  nameInput.dispatchEvent('input', { value: 'Rajnish Kumar' });
  submitButton.dispatchEvent('click', { label: 'Register Student' });
  registrationForm.dispatchEvent('submit', { name: 'Rajnish Kumar' });

  // Remove a listener and verify it no longer fires
  submitButton.removeEventListener('click', onClickLog);
  submitButton.dispatchEvent('click', { label: 'Click Again (handler 1 removed)' });
}

if (require.main === module) {
  runDemo();
}

module.exports = { DOMElement, DOMEvent, runDemo };
