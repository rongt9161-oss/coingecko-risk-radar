# Superteam Earn submission draft — Long Tail: Analytics, Data & Media

**DO NOT FILE YET** — pending: GitHub Pages enabled + verified, demo
video uploaded, screenshots added. Latest-submit target: 2026-12-14.
Listing: https://superteam.fun/earn/listing/long-tail-analytics-data-and-media-with-coingecko-data/
Submit via the human account @courageous-maroon-33.

---

## Project name
Long-Tail Risk Radar

## Title / one-liner
A daily risk leaderboard for long-tail Solana tokens: every trending
token, scored by one transparent checklist, ranked riskiest-first —
with a shareable digest that says why in one line per token.

## Description
Every day, hundreds of long-tail Solana tokens trend on hype alone, and
the facts that actually sink holders — an issuer who can still print
supply, ten wallets holding most of the float, a $70K market cap with no
exit liquidity — are scattered across an API and a blockchain nobody
checks before buying.

Long-Tail Risk Radar checks them, daily, for the whole trending
universe:

1. **Discover** — the universe is the base tokens of CoinGecko's
   trending on-chain Solana pools (plus BONK / JUP / USDC as calibration
   anchors), so the board always reflects what the market is actually
   trading today.
2. **Score** — each token runs through a published, fixed ruleset over
   live CoinGecko API data and Solana mainnet facts: market & liquidity
   (30), 90-day price behaviour (20), holder concentration (25), mint &
   freeze authority (15), community interest (10). Every figure carries
   its source endpoint and fetch timestamp; sections without data are
   excluded and the memo says so — nothing is invented.
3. **Rank & explain** — tokens are ranked riskiest-first, and a daily
   digest gives the top 10 riskiest and 3 safest, each with a one-line
   reason generated from its own checklist ("Top-10 accounts hold 77.0%
   of supply", "Mint authority is still active — the issuer can print
   new supply at will").

From the first real run (2026-12-07): the riskiest trending token
scored risk 59 (top-10 accounts hold 77.0% of supply); the board also
flags USDC — mint and freeze authorities still active — because the
checklist measures contract control, not brand trust. Calibration
anchors BONK (safety 79) and JUP (66) reproduce exactly the scores our
AI Agents track entry published for them.

This is a separate project from our AI Agents track entry: that one
writes a due-diligence memo for a single token you ask about; this one
is a batch product — a ranking and a daily read — built new for this
track (universe discovery, batch runner, reason generator, digest and
leaderboard are new code from 7 Dec; the scoring engine is forked from
our own track-1 project and credited in the README).

Data provided by CoinGecko API and Solana mainnet RPC. A research aid,
not investment advice.

## Links
- **Live demo:** https://rongt9161-oss.github.io/coingecko-risk-radar/
  _(enable Pages + verify before filing)_
- **GitHub repo:** https://github.com/rongt9161-oss/coingecko-risk-radar
- **Demo video (≤3 min):** _(YouTube unlisted link — to be recorded:
  leaderboard → one token's memo → digest)_
- **Today's digest (in repo):**
  https://github.com/rongt9161-oss/coingecko-risk-radar/blob/main/reports/2026-12-07/digest.md

## Tech
Node.js (standard library only, zero dependencies) · CoinGecko API
(coins, market_chart, onchain trending pools + top holders) · Solana
JSON-RPC (getAccountInfo, getTokenLargestAccounts) · static HTML
leaderboard + local server.
