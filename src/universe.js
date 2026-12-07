'use strict';
/**
 * Universe discovery for the Risk Radar.
 *
 * The board tracks *long-tail Solana tokens people are actually trading
 * today*, not a hand-picked list. Primary source: CoinGecko's onchain
 * trending-pools endpoint for Solana (GeckoTerminal data) — the base
 * token of each trending pool is a token the market is moving right
 * now. Fallback: CoinGecko /search/trending coin ids (the pipeline
 * resolves each id and drops anything without a Solana mint).
 *
 * Three tracked majors (BONK, JUP, USDC) are always included as
 * calibration anchors: they are the same tokens the track-1
 * due-diligence agent sampled, so readers can compare the board
 * against known quantities.
 */
const { cgGet } = require('./coingecko');

const ANCHORS = [
  { mint: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263', label: 'BONK (anchor)' },
  { mint: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN', label: 'JUP (anchor)' },
  { mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', label: 'USDC (anchor)' },
];

/** Trending Solana pool base tokens via CoinGecko onchain (Pro). */
async function trendingPoolMints(limit = 12) {
  const r = await cgGet('/onchain/networks/solana/trending_pools?page=1', { ttlMs: 30 * 60 * 1000 });
  const pools = (r.data && r.data.data) || [];
  const out = [];
  const seen = new Set();
  for (const p of pools) {
    const rel = p.relationships && p.relationships.base_token && p.relationships.base_token.data;
    if (!rel || !rel.id) continue;
    const mint = rel.id.replace(/^solana_/, '');
    if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint) || seen.has(mint)) continue;
    seen.add(mint);
    const a = p.attributes || {};
    out.push({
      mint,
      label: `trending pool: ${a.name || mint.slice(0, 6)}`,
      pool: {
        name: a.name || null,
        reserveUsd: a.reserve_in_usd != null ? Number(a.reserve_in_usd) : null,
        volume24hUsd: a.volume_usd && a.volume_usd.h24 != null ? Number(a.volume_usd.h24) : null,
      },
    });
    if (out.length >= limit) break;
  }
  return out;
}

/** Fallback universe: CoinGecko search/trending coin ids. */
async function trendingSearchIds(limit = 12) {
  const r = await cgGet('/search/trending', { ttlMs: 30 * 60 * 1000 });
  const coins = (r.data && r.data.coins) || [];
  return coins.slice(0, limit).map((c) => ({
    id: c.item && c.item.id,
    label: `search/trending: ${c.item && c.item.name}`,
  })).filter((x) => x.id);
}

/**
 * Build today's universe: [{input, label, pool?}] where input is a
 * Solana mint (preferred) or a CoinGecko id (fallback path).
 */
async function buildUniverse({ trendingLimit = 9 } = {}) {
  const entries = [];
  const seenMints = new Set(ANCHORS.map((a) => a.mint));
  let source = 'coingecko-onchain-trending-pools';
  try {
    const mints = await trendingPoolMints(trendingLimit + 3);
    for (const t of mints) {
      if (seenMints.has(t.mint)) continue;
      seenMints.add(t.mint);
      entries.push({ input: t.mint, label: t.label, pool: t.pool });
      if (entries.filter((e) => e.pool).length >= trendingLimit) break;
    }
    if (!entries.length) throw new Error('no trending pool mints parsed');
  } catch (e) {
    source = `search-trending-fallback (${e.message})`;
    const ids = await trendingSearchIds(trendingLimit);
    for (const t of ids) entries.push({ input: t.id, label: t.label });
  }
  for (const a of ANCHORS) entries.push({ input: a.mint, label: a.label, anchor: true });
  return { entries, source };
}

module.exports = { buildUniverse, ANCHORS };
