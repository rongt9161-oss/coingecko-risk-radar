# Due-Diligence Memo — QuStream (QST)

Generated: 2026-12-07T08:51:20.253Z
Solana mint: `AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump`
CoinGecko id: `qustream` · market-cap rank #1933

## Verdict
**Score: 55 points / 100 — MIXED PROFILE — material risks flagged below; deeper manual review warranted.**

| Section | Weight | Points |
|---|---|---|
| Market & liquidity | 30 | 10 |
| Price behaviour | 20 | 5 |
| Holder concentration | 25 | 25 |
| Mint & freeze safety | 15 | 15 |
| Community interest | 10 | 0 |

## Key figures
- Price: $0.00248 (24h -12.5%, 30d 79.4%)
- Market cap: $2,477,371 · FDV: $2,477,371 · 24h volume: $288,000
- ATH: $0.0284 (-91.3% from ATH)
- 90d annualised volatility: 260% · max drawdown 90d: -58.1% (91 daily closes)
- Holder concentration: top-1 11.2% · top-10 29.2% · top-20 n/a (source publishes top 10 accounts) of supply
- Mint authority: renounced (null) · Freeze authority: renounced (null) · decimals 6

## Checklist
| Check | Section | Status | Detail |
|---|---|---|---|
| Market capitalisation | Market & liquidity | FAIL | < $100M — small-cap, high slippage risk. |
| 24h volume / market cap | Market & liquidity | PASS | 11.63% daily turnover (pass ≥ 5%, warn ≥ 1%). |
| Listed markets (tickers) | Market & liquidity | FAIL | Distinct trading pairs reported by CoinGecko (pass ≥ 50, warn ≥ 10). |
| Annualised volatility (90d) | Price behaviour | FAIL | 260% annualised from daily log returns (pass ≤ 80%, warn ≤ 150%). |
| Max drawdown (90d) | Price behaviour | WARN | -58.1% peak-to-trough in the last 90 days (pass ≥ −30%, warn ≥ −60%). |
| 30d price change | Price behaviour | INFO | +79.4% over 30 days (informational, not scored as good/bad). |
| Top-10 accounts share of supply | Holder concentration | PASS | 29.2% of supply sits in the 10 largest token accounts (pass ≤ 35%, warn ≤ 60%). Largest *accounts* include exchange, LP and custody wallets — an upper bound on holder concentration, not a count of people. |
| Largest account share | Holder concentration | PASS | 11.2% in the single largest account (pass ≤ 15%, warn ≤ 30%). Largest *accounts* include exchange, LP and custody wallets — an upper bound on holder concentration, not a count of people. |
| Mint authority | Mint & freeze safety | PASS | Renounced — no one can mint new supply. |
| Freeze authority | Mint & freeze safety | PASS | Renounced — holders cannot be frozen out of their tokens. |
| CoinGecko watchlist users | Community interest | FAIL | 747 users track this token on CoinGecko (pass ≥ 100k, warn ≥ 10k). |
| CoinGecko sentiment votes (up) | Community interest | INFO | 100% of CoinGecko votes are positive (informational — vote counts can be small). |

## Notes & caveats
- Largest token accounts include exchange, liquidity-pool and custody wallets; concentration figures are an upper bound, not a count of individual holders.
- Scores are a transparent rules checklist over public data — a research aid, not investment advice.
- Data: CoinGecko API and Solana mainnet RPC. Figures are as of the fetch timestamps listed under Sources.

## Sources
- CoinGecko coin by Solana contract: https://pro-api.coingecko.com/api/v3/coins/solana/contract/AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump — fetched 2026-12-07T08:50:55.325Z
- CoinGecko market_chart 90d: https://pro-api.coingecko.com/api/v3/coins/qustream/market_chart?vs_currency=usd&days=90 — fetched 2026-12-07T08:50:55.642Z
- Solana RPC getAccountInfo (mint): https://api.mainnet-beta.solana.com — fetched 2026-12-07T08:50:56.048Z
- CoinGecko onchain top_holders: https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump/top_holders — fetched 2026-12-07T08:51:20.252Z

Data provided by CoinGecko API and Solana mainnet RPC.