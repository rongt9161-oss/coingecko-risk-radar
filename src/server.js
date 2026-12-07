'use strict';
/**
 * Local server for the Risk Radar (Node stdlib only).
 *   npm start  →  http://localhost:8790
 * Serves the latest generated leaderboard (docs/), the board JSON at
 * /api/leaderboard, and single-token memos at /api/dd?mint=… | ?id=…
 */
require('./env');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { runDueDiligence } = require('./dd');

const PORT = Number(process.env.PORT || 8790);
const DOCS = path.join(__dirname, '..', 'docs');
const LATEST = path.join(__dirname, '..', 'data', 'latest.json');
const TYPES = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.md': 'text/markdown; charset=utf-8' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  try {
    if (url.pathname === '/api/health') {
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }
    if (url.pathname === '/api/leaderboard') {
      if (!fs.existsSync(LATEST)) throw new Error('no board generated yet — run: node src/radar.js');
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(fs.readFileSync(LATEST, 'utf8'));
    }
    if (url.pathname === '/api/dd') {
      const input = url.searchParams.get('mint') || url.searchParams.get('id');
      if (!input) throw new Error('pass ?mint=<address> or ?id=<coingecko-id>');
      const memo = await runDueDiligence(input);
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify(memo, null, 2));
    }
    const rel = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '');
    const fp = path.join(DOCS, rel);
    if (!fp.startsWith(DOCS) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('not found');
    }
    res.writeHead(200, { 'content-type': TYPES[path.extname(fp)] || 'application/octet-stream' });
    return res.end(fs.readFileSync(fp));
  } catch (e) {
    res.writeHead(500, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ error: e.message }));
  }
});

server.listen(PORT, () => console.log(`Risk Radar server on http://localhost:${PORT}`));
