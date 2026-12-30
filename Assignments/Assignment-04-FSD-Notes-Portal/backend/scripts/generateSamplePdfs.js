const fs = require('fs');
const path = require('path');

const FILES_DIR = path.join(__dirname, '..', 'files');

const SAMPLE_DOCS = [
  {
    filename: 'FSD-Node.pdf',
    title: 'FSD - Node.js & Express Notes',
    lines: [
      'SAMPLE PLACEHOLDER DOCUMENT',
      'Not actual course lecture notes.',
      'Replace this file with the official FSD-Node.pdf before final submission.',
      '',
      'Suggested Topics: Node.js Runtime, Modules, File System, HTTP Server, Express.js.'
    ]
  },
  {
    filename: 'React-Notes.pdf',
    title: 'React.js Notes',
    lines: [
      'SAMPLE PLACEHOLDER DOCUMENT',
      'Not actual course lecture notes.',
      'Replace this file with the official React-Notes.pdf before final submission.',
      '',
      'Suggested Topics: Components, Props, State, useState/useEffect Hooks, Lists & Keys.'
    ]
  },
  {
    filename: 'JavaScript-Notes.pdf',
    title: 'JavaScript (ES6+) Notes',
    lines: [
      'SAMPLE PLACEHOLDER DOCUMENT',
      'Not actual course lecture notes.',
      'Replace this file with the official JavaScript-Notes.pdf before final submission.',
      '',
      'Suggested Topics: Closures, Promises, Async/Await, Array filter/map, DOM & Fetch.'
    ]
  }
];

function escapePdfText(text) {
  return String(text).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildMinimalPdf(title, lines) {
  const streamCommands = [
    'BT',
    '/F1 18 Tf',
    '54 740 Td',
    `(${escapePdfText(title)}) Tj`,
    '/F1 11 Tf',
    '0 -28 Td',
    '(---------------------------------------------------------------------) Tj'
  ];

  for (const line of lines) {
    streamCommands.push('0 -20 Td');
    streamCommands.push(`(${escapePdfText(line)}) Tj`);
  }

  streamCommands.push('ET');
  const contentStream = streamCommands.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    `5 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf8')} >>\nstream\n${contentStream}\nendstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

function generateAllSamplePdfs() {
  fs.mkdirSync(FILES_DIR, { recursive: true });
  for (const doc of SAMPLE_DOCS) {
    const targetPath = path.join(FILES_DIR, doc.filename);
    const buffer = buildMinimalPdf(doc.title, doc.lines);
    fs.writeFileSync(targetPath, buffer);
    console.log(`Generated sample placeholder PDF: ${targetPath} (${buffer.length} bytes)`);
  }
}

if (require.main === module) {
  generateAllSamplePdfs();
}

module.exports = { buildMinimalPdf, generateAllSamplePdfs, SAMPLE_DOCS };
