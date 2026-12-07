# Long-Tail Risk Radar — Daily Digest · 2026-12-07

Generated 2026-12-07T08:52:44.376Z. Universe: 9 Solana tokens scored (source: coingecko-onchain-trending-pools; includes BONK / JUP / USDC as calibration anchors). Risk score = 100 − safety score from the transparent checklist in the scoring engine (market & liquidity 30, price behaviour 20, holder concentration 25, mint & freeze safety 15, community 10).

## 🔴 Top 10 riskiest

1. **AVA** (Ava AI) — risk **59/100** · mcap $8.7M — Top-10 accounts hold 77.0% of supply — heavy concentration in a few wallets. [full memo](memos/ava-ai.md)
2. **BLIP** (Blip) — risk **50/100** · mcap n/a — Only 3 listed markets on CoinGecko — few places to trade or exit. [full memo](memos/blip.md)
3. **QI** (Quantum Inu) — risk **50/100** · mcap $808.3K — Market cap is only $808.3K — small-cap, thin books, high slippage risk. [full memo](memos/quantum-inu-2.md)
4. **HKR** (HOKORI) — risk **45/100** · mcap $73.0K — Market cap is only $73.0K — small-cap, thin books, high slippage risk. [full memo](memos/hokori.md)
5. **QST** (QuStream) — risk **45/100** · mcap $2.5M — Market cap is only $2.5M — small-cap, thin books, high slippage risk. [full memo](memos/qustream.md)
6. **STONK** (STONK) — risk **40/100** · mcap $37.7M — Market cap is only $37.7M — small-cap, thin books, high slippage risk. [full memo](memos/stonk-3.md)
7. **JUP** (Jupiter) — risk **34/100** · mcap $706.5M — Top-10 accounts hold 64.7% of supply — heavy concentration in a few wallets. [full memo](memos/jupiter-exchange-solana.md)
8. **USDC** (USDC) — risk **24/100** · mcap $68.91B — Mint authority is still active — the issuer can print new supply at will. [full memo](memos/usd-coin.md)
9. **BONK** (Bonk) — risk **21/100** · mcap $174.9M — Top-10 accounts hold 40.8% of supply — heavy concentration in a few wallets. [full memo](memos/bonk.md)

## 🟢 3 safest on today's board

1. **BONK** (Bonk) — risk **21/100** — Top-10 accounts hold 40.8% of supply — heavy concentration in a few wallets. [full memo](memos/bonk.md)
2. **USDC** (USDC) — risk **24/100** — Mint authority is still active — the issuer can print new supply at will. [full memo](memos/usd-coin.md)
3. **JUP** (Jupiter) — risk **34/100** — Top-10 accounts hold 64.7% of supply — heavy concentration in a few wallets. [full memo](memos/jupiter-exchange-solana.md)

## Full board

| # | Token | Risk | Safety | Market cap | Top-10 holders | Mint auth | Freeze auth |
|---|---|---|---|---|---|---|---|
| 1 | AVA | 59 | 41 | $8.7M | 77.0% | renounced | renounced |
| 2 | BLIP | 50 | 50 | n/a | 21.1% | renounced | renounced |
| 3 | QI | 50 | 50 | $808.3K | 24.7% | renounced | renounced |
| 4 | HKR | 45 | 55 | $73.0K | 35.1% | renounced | renounced |
| 5 | QST | 45 | 55 | $2.5M | 29.2% | renounced | renounced |
| 6 | STONK | 40 | 60 | $37.7M | 21.3% | renounced | renounced |
| 7 | JUP | 34 | 66 | $706.5M | 64.7% | renounced | renounced |
| 8 | USDC | 24 | 76 | $68.91B | 39.1% | ACTIVE | ACTIVE |
| 9 | BONK | 21 | 79 | $174.9M | 40.8% | renounced | renounced |

Screened out this run (3): trending pool: QBTC / SOL — CoinGecko API 404 for /coins/solana/contract/6XEE4YaxNArfMdh9KMqen9UgpwuMSCydY2mB5o31pump: {"error":"coin not found"}; trending pool: BITCOINER / WBTC — CoinGecko API 404 for /coins/solana/contract/CiYjMv6g6QvsAExDtdpcHPraCcZPRNu28Fad4ekEETCH: {"error":"coin not found"}; trending pool: Jesus / SOL — CoinGecko API 404 for /coins/solana/contract/4nudep46jxo3zfFX17dtVGDSrw2PGGHuVioxXLbypump: {"error":"coin not found"}

---
Method: every token is scored by the same published ruleset (src/score.js) over live CoinGecko API data and Solana mainnet RPC facts (mint/freeze authority, largest token accounts). Largest accounts include exchange, LP and custody wallets, so concentration is an upper bound. A research aid, not investment advice.
Data provided by CoinGecko API and Solana mainnet RPC.