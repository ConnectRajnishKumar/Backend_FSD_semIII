# Experiment 01 — Node.js Events & Event Loop

## Aim
1. Create a custom `EventEmitter` that triggers `greet` and `exit` events.
2. Simulate DOM-like event handling in Node.js using the `events` module.
3. Visualize the Node.js event loop using `setTimeout`, `setImmediate`, `Promise.then`, and `process.nextTick`.

## Technologies Used
- Node.js (v18+)
- Built-in `node:events` and `node:fs` modules

## Folder Structure
```text
Experiment-01-Node-Events/
├── custom-event-emitter.js
├── dom-event-simulation.js
├── event-loop-visualization.js
├── package.json
└── README.md
```

## Installation Instructions
No external npm packages are required. Ensure Node.js v18+ is installed.

```bash
cd Experiment-01-Node-Events
```

## Execution Commands
```bash
# Run individual scripts
node custom-event-emitter.js
node dom-event-simulation.js
node event-loop-visualization.js

# Or run all three using npm scripts
npm run all
```

## Expected Output

### `custom-event-emitter.js`
- Prints a one-time initialization greeting (`once`).
- Logs greeting counts and ISO timestamps for `Rajnish` and `Aarav`.
- Removes the `greetLogger` listener and shows the updated listener count.
- Emits and catches a recoverable `error` event safely.
- Triggers `exit` with exit code `0` and total greetings count.

### `dom-event-simulation.js`
- Dispatches `input`, `click`, and `submit` events on simulated `<input>`, `<button>`, and `<form>` objects.
- Shows `event.preventDefault()` setting `defaultPrevented=true`.
- Removes the first click handler and verifies only the second handler runs.

### `event-loop-visualization.js`
- **Phase A (top-level):** Synchronous logs execute first, followed by `process.nextTick`, then `Promise.then`, and finally `setTimeout(0)` / `setImmediate` (whose relative order at top-level can vary slightly depending on process startup timing).
- **Phase B (inside `fs.readFile`):** `process.nextTick` → `Promise.then` → `setImmediate` → `setTimeout(0)`.

## Explanation of Implementation
- `AppEmitter` extends `EventEmitter` to encapsulate domain-specific methods (`greet()` and `shutdown()`) that emit structured payloads.
- `DOMElement` wraps a private `EventEmitter` instance behind familiar browser APIs (`addEventListener`, `removeEventListener`, `dispatchEvent`) and constructs a `DOMEvent` object carrying `type`, `target`, `detail`, `timestamp`, and `preventDefault()`.
- `event-loop-visualization.js` separates top-level scheduling from I/O callback scheduling so students clearly observe the **Check** phase running ahead of the **Timers** phase inside an I/O cycle.

## Important Concepts Learned
- Publish–subscribe (observer) pattern in Node.js
- `on()`, `once()`, `off()`, `emit()`, and `listenerCount()`
- Why attaching an `error` listener prevents uncaught crashes
- Node.js event loop priority: Sync → `process.nextTick` → Promise microtasks → Timers / Check phases
