# Experiment 06 — Express HTML Routes using `fs`

## Aim
Build a simple Express.js server that serves separate HTML files (`index.html`, `about.html`, `contact.html`) for the `/`, `/about`, and `/contact` routes using the built-in Node.js `fs` module.

## Technologies Used
- Node.js (v18+)
- Express.js
- Built-in `node:fs/promises` and `node:path` modules
- HTML5 & CSS3

## Folder Structure
```text
Experiment-06-Express-HTML-Routes/
├── public/
│   ├── about.html
│   ├── contact.html
│   ├── index.html
│   └── styles.css
├── package.json
├── server.js
├── test.js
└── README.md
```

## Installation Instructions
```bash
cd Experiment-06-Express-HTML-Routes
npm install
```

## Execution Commands
```bash
# Start server on http://localhost:3006
npm start

# Run automated route verification tests
npm test
```

## Expected Output
- `GET /` serves `public/index.html` with `200 OK` and `text/html`.
- `GET /about` serves `public/about.html` with `200 OK` and `text/html`.
- `GET /contact` serves `public/contact.html` with `200 OK` and `text/html`.
- `GET /styles.css` serves the shared stylesheet.
- Unknown routes return a friendly `404` HTML page.

## Explanation of Implementation
- A reusable `sendFileWithFs()` helper reads files asynchronously from `public/` using `fs/promises.readFile()`.
- Errors from file reads are forwarded to Express error-handling middleware using `next(err)`.

## Important Concepts Learned
- Express routing with `app.get()`
- Reading and serving HTML files with `fs/promises`
- Middleware ordering for 404 and 500 responses
