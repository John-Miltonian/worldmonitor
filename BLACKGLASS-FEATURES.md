# Blackglass public-data edition

The fork keeps public data tools and removes paid-service teasers. It does not claim a Pro account or change access rules on World Monitor's servers.

## Available locally without an account

- Multiple dashboard tabs, persisted in the isolated browser profile.
- Any of the public dashboard panels; the client-side 40-panel selection ceiling is removed. Source/feed limits remain unchanged.
- CSV and JSON exports of data already loaded in the browser. The native popup saves them to `~/Downloads/WorldMonitor/` and shows the saved filename. PDF printing is omitted because the popup has no print dialog.
- Public map layers, current news/search, public intelligence summaries, country-instability data and the public five-factor country scorecard.

## Removed from the interface

Panels: Stock Analysis, Backtesting, Daily Market Brief, Latest Brief, AI Market Implications, Deduct Situation, WM Analyst, WSB Ticker Scanner, Regional Intelligence, Trade Policy and Global Procurement. Other panels marked `premium: locked`, static paid teaser panels, and premium custom widgets are omitted too. They do not mount their loaders.

Paid-only map layers such as Country Resilience are removed from the layer picker, search catalog and restored layer state. The existing free portions of enhanced layers remain usable.

Locked country-detail cards and upgrade placeholders are hidden; public news, signals and country information remain. Settings omit hosted account, paid API/embed, MCP-agent and cloud-sync pages. Pro labels and upgrade controls are removed.

## Data dependencies

The premium RPC registry is `src/shared/premium-paths.ts`. Its hosted services include metered AI analysis, historical/semantic archives, account-private briefs/alerts/investigations, resilience datasets, supply-chain simulations, procurement, premium trade data, flight-status/pricing providers and provider-paid aircraft enrichment. Hiding a client gate cannot produce these datasets. The registry, API token injection, authentication and server entitlement enforcement remain unchanged.

For public alternatives within this dashboard, use news/search and country timelines in place of paid archives; country instability plus the public five-factor scorecard in place of the paid resilience ranking; public airport-delay and military-activity layers in place of metered flight-status lookups. These are different datasets, not equivalent replacements or newly unlocked services.

The map/news still use the ordinary hosted public services and remain subject to their availability and limits. No new API keys or subscriptions are supplied.
