# PM Pocket Kit

Four everyday project-management tools in one page – **risk register with heatmap, earned value (EVM) calculator, RACI builder with checks and stakeholder map**. PMBOK-aligned, no installation.

[![Version](https://img.shields.io/badge/version-1.0.0-0a8f86)](CHANGELOG.md) [![License: MIT](https://img.shields.io/badge/license-MIT-0d1321)](LICENSE) ![PWA](https://img.shields.io/badge/PWA-installable-5b4bdb) ![No dependencies](https://img.shields.io/badge/dependencies-none-0a8f86)

**▶ Open the app:** https://harishindl.github.io/pm-pocket-kit/

![PM Pocket Kit demo](docs/demo.gif)

## Tools
| Tool | What it does |
|---|---|
| **Risk register** | Probability × impact scoring, response strategy, owner and action; 5×5 heatmap and top-5 list |
| **Earned value** | PV, EV, AC, CV, SV, CPI, SPI, EAC (three methods), ETC, VAC, TCPI – plus a plain-language status sentence for your report |
| **RACI builder** | Click to assign R/A/C/I; automatic checks: exactly one A per task, missing R, unused roles, bottlenecks |
| **Stakeholder map** | Power/interest grid with attitude and engagement strategy |

Every tool exports to **Markdown** (paste into Confluence, Jira, Teams or e-mail) or **CSV** (Excel).

## Privacy
Runs entirely in your browser. No server, no tracking – data stays in `localStorage` on your device.

## Install as an app
Open the link above in Chrome or Edge and click **⤓ Install app** (or the install icon in the address bar). On iPhone/iPad: Safari → Share → *Add to Home Screen*. The app then opens in its own window and works offline.

## Run locally
No build step and no dependencies – plain HTML, CSS and JavaScript.
```bash
git clone https://github.com/harishindl/pm-pocket-kit.git
cd pm-pocket-kit
python3 -m http.server 8000   # then open http://localhost:8000
```
Opening `index.html` directly also works (offline mode needs a web server).

## Project structure
```
pm-pocket-kit/
├── index.html              # app shell and tabs
├── css/styles.css          # design system
├── js/core.js              # state, storage, export helpers, tabs
├── js/risk.js              # risk register and heatmap
├── js/evm.js               # earned value calculations and status sentence
├── js/raci.js              # RACI matrix and consistency checks
├── js/stakeholders.js      # stakeholder table and power/interest grid
├── js/app.js               # actions, startup, PWA install
├── manifest.webmanifest    # installable app metadata
├── sw.js                   # offline support (service worker)
├── icons/                  # app icons (SVG, 192, 512, maskable)
└── docs/                   # screenshot and demo
```

## Also by me
- [AI Use Case Canvas](https://harishindl.github.io/ai-use-case-canvas/) – score and prioritise AI use cases with an EU AI Act check

## Contributing
Ideas and pull requests are welcome – see [CONTRIBUTING.md](CONTRIBUTING.md).

## License
MIT © 2026 Harish Thotli, PMP®
