# Blackglass desktop edition

A personal, quiet frontend fork of World Monitor for the Blackglass Omarchy plugin.

Build with Node.js 24: `npm ci --ignore-scripts` then `npm run build:blackglass`.
The output is `dist/`. The edition flag is `VITE_BLACKGLASS_EDITION=true`.

This edition does not mount the promotional banner, header sign-in widget,
GitHub star prompt, or floating paid-analyst launcher. Upgrade and account
marketing links are hidden, including on mobile. The map, news, search,
settings, source attribution, license, and API access checks remain intact.
Local dashboard tabs, public-panel selection and CSV/JSON exports are available without a subscription. Paid-service panels, layers and settings are removed rather than unlocked. See [BLACKGLASS-FEATURES.md](BLACKGLASS-FEATURES.md) for the feature audit and data dependencies.

The Omarchy renderer serves this locally built frontend in its isolated
headless browser while retaining the normal hosted World Monitor origin and
public data requests. No local World Monitor backend or exposed HTTP server
is needed. Source: https://github.com/John-Miltonian/worldmonitor/tree/blackglass

Based on upstream commit fd3b19a85108510c81bd18f5b923c577a075593a.
The upstream AGPL-3.0-only license and attributions are retained.

Blackglass SVG map controls preserve high-resolution scroll distance and ease
wheel zoom on animation frames. Dragging has no CSS transform delay; starting
a drag or using another zoom control cancels the wheel easing.
