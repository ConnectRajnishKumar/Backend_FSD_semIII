# Experiment 02 — File System (`fs` Module)

## Aim
Perform complete CRUD operations (Create, Read, Update/Append, Rename, Delete) on files using the built-in Node.js `fs` module, comparing synchronous and asynchronous (`fs/promises`) approaches.

## Technologies Used
- Node.js (v18+)
- Built-in `node:fs`, `node:fs/promises`, and `node:path` modules

## Folder Structure
```text
Experiment-02-File-System/
├── async-operations.js
├── index.js
├── package.json
├── sample.txt
├── sync-operations.js
└── README.md
```

## Installation Instructions
No external packages are required.

```bash
cd Experiment-02-File-System
```

## Execution Commands
```bash
# Run complete demo (reads sample.txt + sync CRUD + async CRUD)
node index.js

# Or run separately
npm run sync
npm run async
```

## Expected Output
1. Reads and prints `sample.txt` without modifying it.
2. Runs synchronous CRUD (`writeFileSync`, `readFileSync`, `appendFileSync`, `renameSync`, `statSync`, `unlinkSync`) on a temporary file.
3. Runs asynchronous CRUD (`writeFile`, `readFile`, `appendFile`, `rename`, `stat`, `unlink`) with `async/await` on a temporary file.
4. Cleans up all temporary files so the folder remains tidy.

## Explanation of Implementation
- `sync-operations.js` uses blocking methods, which are easy to trace step by step and useful for small startup scripts or CLI tools.
- `async-operations.js` uses non-blocking `fs/promises` methods with `async/await`, which is the recommended approach for Node.js web servers so the event loop stays responsive.
- `path.join(__dirname, ...)` guarantees cross-platform file paths regardless of the current working directory.

## Important Concepts Learned
- Difference between blocking (sync) and non-blocking (async) I/O
- Using `utf8` encoding when reading/writing text files
- Safe error handling and cleanup using `try/catch` and `ENOENT` checks
- Cross-platform path construction with `node:path`
