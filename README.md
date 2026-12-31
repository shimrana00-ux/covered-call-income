# Covered Call Income Analyzer

**Model covered-call premium cash flow, breakeven, capped upside, simple annualized premium yield, and downside exposure.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/covered-call-income/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/covered-call-income/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the live analyzer](https://shimrana00-ux.github.io/covered-call-income/)**

## Inputs

- Shares covered (in 100-share contract lots)
- Stock price at entry
- Call strike
- Premium received per share
- Days to expiration

## Outputs and formulas

- **Premium received:** premium per share × shares.
- **Breakeven:** entry stock price − premium per share.
- **Maximum profit if assigned:** (strike − entry stock price + premium per share) × shares.
- **Simple annualized premium yield:** (premium per share ÷ entry stock price) × (365 ÷ days to expiration) × 100.
- **Maximum loss if shares fall to zero:** (entry stock price − premium per share) × shares.

Annualized premium yield is a simple extrapolation of one option premium over a 365-day year. It assumes the same premium could be earned repeatedly and is not a forecast or a compounded return. It excludes transaction costs, taxes, dividends, early assignment, changes in implied volatility, and the risk that later options offer lower premiums.

## Important risks and limitations

A covered call caps upside above the strike and leaves substantial downside exposure to the underlying shares. The maximum-loss figure assumes the shares fall to zero and the premium is retained; it does not account for dividends or other cash flows. The tool assumes standard 100-share contracts and does not model adjusted contracts, partial assignments, rolling, early exercise, or transaction costs. This is an educational payoff worksheet, not a recommendation to trade.

## Run locally

Open `index.html` in a modern browser. The calculator runs client-side and needs no account or API key.

## Part of Eleanor Ridge

Explore the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/).

## License

MIT — see [LICENSE](LICENSE).
