'use strict';
/**
 * Report rendering for the Risk Radar.
 *
 * From one batch run, produce:
 *  - reports/<date>/digest.md      shareable daily digest (Markdown)
 *  - docs/index.html               static leaderboard page (GitHub Pages demo)
 *  - docs/tokens/<id>.html         per-token detail page (figures + checklist + sources)
 *
 * All figures come from the memos produced by dd.js; this module only
 * formats. CoinGecko attribution is printed on every output, as the
 * API terms require.
 */
const fs = require('fs');
const path = require('path');
const { pct, usd } = require('./reason');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function slugOf(row) {
  return row.id.replace(/[^a-z0-9-]/gi, '-');
}

function digestMarkdown(board) {
  const { date, generatedAt, universeSource, rows, failures } = board;
  const L = [];
  L.push(`# Long-Tail Risk Radar — Daily Digest · ${date}`);
  L.push('');
  L.push(`Generated ${generatedAt}. Universe: ${rows.length} Solana tokens scored` +
    ` (source: ${universeSource}; includes BONK / JUP / USDC as calibration anchors).` +
    ` Risk score = 100 − safety score from the transparent checklist in the scoring engine` +
    ` (market & liquidity 30, price behaviour 20, holder concentration 25, mint & freeze safety 15, community 10).`);
  L.push('');
  L.push(`## 🔴 Top 10 riskiest`);
  L.push('');
  rows.slice(0, 10).forEach((r, i) => {
    L.push(`${i + 1}. **${r.symbol}** (${r.name}) — risk **${r.risk}/100** · mcap ${usd(r.facts.marketCapUsd)} — ${r.reason} [full memo](memos/${slugOf(r)}.md)`);
  });
  L.push('');
  L.push(`## 🟢 3 safest on today's board`);
  L.push('');
  [...rows].sort((a, b) => a.risk - b.risk).slice(0, 3).forEach((r, i) => {
    L.push(`${i + 1}. **${r.symbol}** (${r.name}) — risk **${r.risk}/100** — ${r.reason} [full memo](memos/${slugOf(r)}.md)`);
  });
  L.push('');
  L.push(`## Full board`);
  L.push('');
  L.push(`| # | Token | Risk | Safety | Market cap | Top-10 holders | Mint auth | Freeze auth |`);
  L.push(`|---|---|---|---|---|---|---|---|`);
  rows.forEach((r, i) => {
    L.push(`| ${i + 1} | ${r.symbol} | ${r.risk} | ${r.safety} | ${usd(r.facts.marketCapUsd)} | ${r.holderShares.top10Share != null ? pct(r.holderShares.top10Share) : 'n/a'} | ${r.mintInfo && r.mintInfo.decimals != null ? (r.mintInfo.mintAuthority ? 'ACTIVE' : 'renounced') : 'n/a'} | ${r.mintInfo && r.mintInfo.decimals != null ? (r.mintInfo.freezeAuthority ? 'ACTIVE' : 'renounced') : 'n/a'} |`);
  });
  if (failures.length) {
    L.push('');
    L.push(`Screened out this run (${failures.length}): ${failures.map((f) => `${f.label} — ${f.error}`).join('; ')}`);
  }
  L.push('');
  L.push(`---`);
  L.push(`Method: every token is scored by the same published ruleset (src/score.js) over live CoinGecko API data and Solana mainnet RPC facts (mint/freeze authority, largest token accounts). Largest accounts include exchange, LP and custody wallets, so concentration is an upper bound. A research aid, not investment advice.`);
  L.push(`Data provided by CoinGecko API and Solana mainnet RPC.`);
  return L.join('\n');
}

const CSS = `
  :root { --bg:#0b1020; --card:#141a2e; --line:#26304f; --txt:#e8ecf6; --dim:#9aa7c7; --ok:#3ecf8e; --warn:#f5b544; --fail:#f45d6a; }
  * { box-sizing:border-box; } body { margin:0; font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; background:var(--bg); color:var(--txt); }
  main { max-width:1020px; margin:0 auto; padding:28px 20px 48px; } a { color:#6ea8fe; }
  h1 { font-size:26px; margin:0 0 6px; } .sub { color:var(--dim); font-size:14px; line-height:1.55; }
  table { width:100%; border-collapse:collapse; margin-top:18px; font-size:14px; }
  th, td { padding:9px 10px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }
  th { color:var(--dim); font-weight:600; } .risk { font-weight:700; }
  .bar { height:8px; background:#232c4a; border-radius:4px; min-width:90px; } .bar > div { height:8px; border-radius:4px; }
  .hi { color:var(--fail); } .mid { color:var(--warn); } .lo { color:var(--ok); }
  .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:16px 18px; margin-top:16px; }
  .foot { color:var(--dim); font-size:12.5px; margin-top:26px; line-height:1.6; }
  .tag { font-size:11px; border:1px solid var(--line); border-radius:20px; padding:1px 8px; color:var(--dim); }
`;

function riskClass(risk) { return risk >= 60 ? 'hi' : risk >= 35 ? 'mid' : 'lo'; }
function barColor(risk) { return risk >= 60 ? '#f45d6a' : risk >= 35 ? '#f5b544' : '#3ecf8e'; }

function leaderboardHtml(board) {
  const { date, generatedAt, universeSource, rows, failures } = board;
  const trs = rows.map((r, i) => `<tr>
    <td>${i + 1}</td>
    <td><a href="tokens/${slugOf(r)}.html"><b>${esc(r.symbol)}</b></a> <span class="tag">${esc(r.name)}</span>${r.anchor ? ' <span class="tag">anchor</span>' : ''}<br><span style="color:var(--dim);font-size:12.5px">${esc(r.reason)}</span></td>
    <td class="risk ${riskClass(r.risk)}">${r.risk}</td>
    <td><div class="bar"><div style="width:${r.risk}%;background:${barColor(r.risk)}"></div></div></td>
    <td>${usd(r.facts.marketCapUsd)}</td>
    <td>${r.holderShares.top10Share != null ? pct(r.holderShares.top10Share) : 'n/a'}</td>
    <td>${r.mintInfo && r.mintInfo.decimals != null ? (r.mintInfo.mintAuthority ? '<span class="hi">ACTIVE</span>' : '<span class="lo">renounced</span>') : 'n/a'}</td>
  </tr>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Long-Tail Risk Radar — Solana token risk leaderboard · ${esc(date)}</title><style>${CSS}</style></head>
<body><main>
<h1>🛰️ Long-Tail Risk Radar</h1>
<p class="sub">Daily risk leaderboard for long-tail Solana tokens — ${esc(date)} (generated ${esc(generatedAt)}).<br>
Universe: ${rows.length} tokens scored from ${esc(universeSource)}, plus BONK / JUP / USDC as calibration anchors.
Every token is run through the same transparent checklist (market &amp; liquidity, price behaviour, holder concentration, mint &amp; freeze safety, community interest) over live CoinGecko data and Solana on-chain facts. Click a token for its full scored memo.</p>
<table><thead><tr><th>#</th><th>Token — why it ranks here</th><th>Risk /100</th><th></th><th>Market cap</th><th>Top-10 holders</th><th>Mint authority</th></tr></thead>
<tbody>${trs}</tbody></table>
${failures.length ? `<p class="sub">Screened out this run (${failures.length}): ${failures.map((f) => esc(f.label)).join('; ')} — see the daily digest in the repo for details.</p>` : ''}
<p class="foot">Risk score = 100 − safety score. Largest token accounts include exchange, liquidity-pool and custody wallets, so concentration figures are an upper bound, not a headcount. Scores are a transparent rules checklist over public data — a research aid, not investment advice.<br>
Data provided by <a href="https://www.coingecko.com">CoinGecko</a> API and Solana mainnet RPC. Built for the CoinGecko Long Tail hackathon (Analytics, Data &amp; Media track).</p>
</main></body></html>`;
}

function tokenHtml(row) {
  const f = row.facts;
  const checks = row.checks.map((c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.section)}</td><td class="${c.status === 'fail' ? 'hi' : c.status === 'warn' ? 'mid' : c.status === 'pass' ? 'lo' : ''}">${esc(c.status.toUpperCase())}</td><td>${esc(c.detail)}</td></tr>`).join('\n');
  const sources = row.sources.map((s) => `<li>${esc(s.label)}: ${esc(s.url)} — fetched ${esc(s.fetchedAt)}${s.fromCache ? ' (disk cache)' : ''}</li>`).join('\n');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(row.symbol)} — Risk Radar memo</title><style>${CSS}</style></head>
<body><main>
<p><a href="../index.html">← back to the leaderboard</a></p>
<h1>${esc(row.name)} (${esc(row.symbol)})</h1>
<p class="sub">Risk <b class="${riskClass(row.risk)}">${row.risk}/100</b> · Safety ${row.safety}/100 — ${esc(row.verdict)}<br>${esc(row.reason)}</p>
<div class="card">
<p>Price: ${f.priceUsd != null ? '$' + f.priceUsd : 'n/a'} (24h ${f.change24hPct != null ? f.change24hPct.toFixed(1) + '%' : 'n/a'}, 30d ${f.change30dPct != null ? f.change30dPct.toFixed(1) + '%' : 'n/a'})<br>
Market cap: ${usd(f.marketCapUsd)} · FDV: ${usd(f.fullyDilutedValuationUsd)} · 24h volume: ${usd(f.volume24hUsd)}<br>
${f.volatility90d != null ? `90d volatility: ${(f.volatility90d * 100).toFixed(0)}% annualised · max drawdown 90d: ${(f.maxDrawdown90d * 100).toFixed(1)}%<br>` : ''}
${row.holderShares.top10Share != null ? `Holder concentration: top-1 ${pct(row.holderShares.top1Share)} · top-10 ${pct(row.holderShares.top10Share)} of supply<br>` : ''}
${row.mintInfo && row.mintInfo.decimals != null ? `Mint authority: ${row.mintInfo.mintAuthority ? esc(row.mintInfo.mintAuthority) : 'renounced (null)'} · Freeze authority: ${row.mintInfo.freezeAuthority ? esc(row.mintInfo.freezeAuthority) : 'renounced (null)'}` : ''}</p>
</div>
<table><thead><tr><th>Check</th><th>Section</th><th>Status</th><th>Detail</th></tr></thead><tbody>${checks}</tbody></table>
<div class="card"><b>Sources</b><ul>${sources}</ul></div>
<p class="foot">Data provided by <a href="https://www.coingecko.com">CoinGecko</a> API and Solana mainnet RPC. A research aid, not investment advice.</p>
</main></body></html>`;
}

function writeReports(board, rootDir) {
  const reportDir = path.join(rootDir, 'reports', board.date);
  const memoDir = path.join(reportDir, 'memos');
  const docsDir = path.join(rootDir, 'docs');
  const tokenDir = path.join(docsDir, 'tokens');
  fs.mkdirSync(memoDir, { recursive: true });
  fs.mkdirSync(tokenDir, { recursive: true });
  fs.writeFileSync(path.join(reportDir, 'leaderboard.json'), JSON.stringify(board, null, 2));
  fs.writeFileSync(path.join(reportDir, 'digest.md'), digestMarkdown(board));
  for (const row of board.rows) {
    fs.writeFileSync(path.join(memoDir, `${slugOf(row)}.md`), row.memoMarkdown);
    fs.writeFileSync(path.join(tokenDir, `${slugOf(row)}.html`), tokenHtml(row));
  }
  fs.writeFileSync(path.join(docsDir, 'index.html'), leaderboardHtml(board));
  fs.mkdirSync(path.join(rootDir, 'data'), { recursive: true });
  fs.writeFileSync(path.join(rootDir, 'data', 'latest.json'), JSON.stringify(board, null, 2));
  return { reportDir, docsDir };
}

module.exports = { writeReports, digestMarkdown, leaderboardHtml, tokenHtml, slugOf };
