'use strict';
/**
 * Long-Tail Risk Radar — batch runner.
 *
 *   node src/radar.js [--limit N] [--force]
 *
 * Discovers today's universe of trending long-tail Solana tokens
 * (src/universe.js), runs the full due-diligence pipeline on each
 * (src/dd.js, unchanged from the track-1 engine), converts each memo's
 * safety score into a risk score (100 − safety), ranks riskiest-first,
 * and writes the day's outputs via src/report.js:
 *   reports/<date>/leaderboard.json, digest.md, memos/*.md
 *   docs/index.html + docs/tokens/*.html  (hosted demo)
 *   data/latest.json                      (for the local server)
 *
 * Tokens that fail to resolve/score are recorded as screened-out with
 * the error, never silently dropped and never given invented numbers.
 */
require('./env');
const path = require('path');
const { buildUniverse } = require('./universe');
const { runDueDiligence } = require('./dd');
const { reasonFor } = require('./reason');
const { writeReports } = require('./report');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ROOT = path.join(__dirname, '..');

function toRow(memo, entry) {
  const scoredOutOf = memo.scoreOutOf != null && memo.scoreOutOf > 0 ? memo.scoreOutOf : 100;
  const safety = Math.round((memo.score / scoredOutOf) * 100);
  return {
    id: memo.subject.id,
    name: memo.subject.name,
    symbol: memo.subject.symbol,
    mint: memo.subject.mint,
    anchor: !!entry.anchor,
    universeLabel: entry.label,
    pool: entry.pool || null,
    safety,
    risk: 100 - safety,
    scoreRaw: memo.score,
    scoreOutOf: memo.scoreOutOf,
    verdict: memo.verdict,
    reason: reasonFor(memo),
    facts: memo.facts,
    holderShares: memo.holderShares,
    mintInfo: memo.mintInfo,
    scoreBreakdown: memo.scoreBreakdown,
    scoreWeights: memo.scoreWeights,
    checks: memo.checks,
    sources: memo.sources,
    generatedAt: memo.generatedAt,
    memoMarkdown: memo.markdown,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const li = args.indexOf('--limit');
  const limit = li >= 0 ? Number(args[li + 1]) || 9 : 9;
  const force = args.includes('--force');

  const { entries, source } = await buildUniverse({ trendingLimit: limit });
  console.log(`Universe source: ${source}; ${entries.length} candidates`);

  const rows = [];
  const failures = [];
  for (const entry of entries) {
    try {
      const memo = await runDueDiligence(entry.input, { force });
      if (!memo.subject.mint) {
        failures.push({ label: entry.label, error: 'no Solana mint (not a Solana token)' });
        console.log(`  screened out ${entry.label}: no Solana mint`);
        continue;
      }
      const row = toRow(memo, entry);
      rows.push(row);
      console.log(`  scored ${row.symbol}: safety ${row.safety} / risk ${row.risk}`);
    } catch (e) {
      failures.push({ label: entry.label, error: e.message.slice(0, 200) });
      console.log(`  screened out ${entry.label}: ${e.message.slice(0, 120)}`);
    }
    await sleep(1200);
  }

  rows.sort((a, b) => (b.risk - a.risk) || ((a.facts.marketCapUsd ?? 0) - (b.facts.marketCapUsd ?? 0)) || a.symbol.localeCompare(b.symbol));

  const now = new Date();
  const board = {
    kind: 'long-tail-risk-radar-board',
    date: now.toISOString().slice(0, 10),
    generatedAt: now.toISOString(),
    universeSource: source,
    rows,
    failures,
  };
  const { reportDir } = writeReports(board, ROOT);
  console.log(`\nBoard: ${rows.length} scored, ${failures.length} screened out.`);
  console.log(`Outputs written under ${reportDir} and docs/`);
  for (const r of rows) console.log(`  risk ${String(r.risk).padStart(3)}  ${r.symbol.padEnd(10)} ${r.reason}`);
}

if (require.main === module) {
  main().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });
}

module.exports = { toRow };
