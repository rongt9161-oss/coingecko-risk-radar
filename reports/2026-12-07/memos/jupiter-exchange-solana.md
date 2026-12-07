# Due-Diligence Memo — Jupiter (JUP)

Generated: 2026-12-07T08:52:27.269Z
Solana mint: `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN`
CoinGecko id: `jupiter-exchange-solana` · market-cap rank #80

## Verdict
**Score: 66 points / 100 — MIXED PROFILE — material risks flagged below; deeper manual review warranted.**

| Section | Weight | Points |
|---|---|---|
| Market & liquidity | 30 | 25 |
| Price behaviour | 20 | 10 |
| Holder concentration | 25 | 6.3 |
| Mint & freeze safety | 15 | 15 |
| Community interest | 10 | 10 |

## Key figures
- Price: $0.213 (24h 10.5%, 30d -12.2%)
- Market cap: $706,466,117 · FDV: $1,460,339,809 · 24h volume: $55,383,088
- ATH: $2 (-89.4% from ATH)
- 90d annualised volatility: 110% · max drawdown 90d: -49.5% (91 daily closes)
- Holder concentration: top-1 24.8% · top-10 64.7% · top-20 n/a (source publishes top 10 accounts) of supply
- Mint authority: renounced (null) · Freeze authority: renounced (null) · decimals 6

## Checklist
| Check | Section | Status | Detail |
|---|---|---|---|
| Market capitalisation | Market & liquidity | WARN | $100M–$1B — mid-cap, thinner books. |
| 24h volume / market cap | Market & liquidity | PASS | 7.84% daily turnover (pass ≥ 5%, warn ≥ 1%). |
| Listed markets (tickers) | Market & liquidity | PASS | Distinct trading pairs reported by CoinGecko (pass ≥ 50, warn ≥ 10). |
| Annualised volatility (90d) | Price behaviour | WARN | 110% annualised from daily log returns (pass ≤ 80%, warn ≤ 150%). |
| Max drawdown (90d) | Price behaviour | WARN | -49.5% peak-to-trough in the last 90 days (pass ≥ −30%, warn ≥ −60%). |
| 30d price change | Price behaviour | INFO | -12.2% over 30 days (informational, not scored as good/bad). |
| Top-10 accounts share of supply | Holder concentration | FAIL | 64.7% of supply sits in the 10 largest token accounts (pass ≤ 35%, warn ≤ 60%). Largest *accounts* include exchange, LP and custody wallets — an upper bound on holder concentration, not a count of people. |
| Largest account share | Holder concentration | WARN | 24.8% in the single largest account (pass ≤ 15%, warn ≤ 30%). Largest *accounts* include exchange, LP and custody wallets — an upper bound on holder concentration, not a count of people. |
| Mint authority | Mint & freeze safety | PASS | Renounced — no one can mint new supply. |
| Freeze authority | Mint & freeze safety | PASS | Renounced — holders cannot be frozen out of their tokens. |
| CoinGecko watchlist users | Community interest | PASS | 139,016 users track this token on CoinGecko (pass ≥ 100k, warn ≥ 10k). |
| CoinGecko sentiment votes (up) | Community interest | INFO | 66.67% of CoinGecko votes are positive (informational — vote counts can be small). |

## Notes & caveats
- Largest token accounts include exchange, liquidity-pool and custody wallets; concentration figures are an upper bound, not a count of individual holders.
- Scores are a transparent rules checklist over public data — a research aid, not investment advice.
- Data: CoinGecko API and Solana mainnet RPC. Figures are as of the fetch timestamps listed under Sources.

## Sources
- CoinGecko coin by Solana contract: https://pro-api.coingecko.com/api/v3/coins/solana/contract/JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN — fetched 2026-12-07T08:52:12.683Z
- CoinGecko market_chart 90d: https://pro-api.coingecko.com/api/v3/coins/jupiter-exchange-solana/market_chart?vs_currency=usd&days=90 — fetched 2026-12-07T08:52:12.938Z
- Solana RPC getAccountInfo (mint): https://api.mainnet-beta.solana.com — fetched 2026-12-07T08:52:13.545Z
- CoinGecko onchain top_holders: https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN/top_holders — fetched 2026-12-07T08:52:27.268Z

Data provided by CoinGecko API and Solana mainnet RPC.