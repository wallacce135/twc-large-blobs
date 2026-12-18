const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const CHUNKS_DIR = path.join(
  __dirname,
  '..',
  'node_modules',
  '@heavy-test',
  'payload',
  'chunks'
);

app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    app: 'twc-registry-large-blob-node',
    nodeVersion: process.version,
  });
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.get('/stats', (_req, res) => {
  try {
    if (!fs.existsSync(CHUNKS_DIR)) {
      return res.status(404).json({ error: 'Payload chunks directory not found' });
    }

    const entries = fs.readdirSync(CHUNKS_DIR).filter((name) => name.endsWith('.bin'));
    let totalBytes = 0;

    for (const file of entries) {
      const stat = fs.statSync(path.join(CHUNKS_DIR, file));
      totalBytes += stat.size;
    }

    return res.json({
      files: entries.length,
      totalBytes,
      totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
