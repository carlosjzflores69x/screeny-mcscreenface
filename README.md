# Screeny McScreenface

A small, responsive gallery of mobile UI inspiration. Browse original screen studies, filter them by category, search for ideas, or open a card for a closer look.

The catalog is fictional sample content. Every screen preview is drawn with original HTML and CSS for this demo; this project does not include AppLlama screenshots, branding, copy, or data.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or serve that build locally with `npm run preview`.

### Windows one-click launcher

Install Node.js 18 or newer, then double-click [`install-and-run.bat`](install-and-run.bat). On first run it installs the locked dependencies, starts the local app, and opens it in your browser. Keep the command window open while using the app; close it or press Ctrl+C to stop the server.

To keep the launcher from opening a browser automatically, set `SCREENY_NO_OPEN=1` before running it.

### Claude Code plugin

The `screeny-studio` plugin adds the `/screeny-studio:dev` skill for setting up, running, and verifying this repository from Claude Code. Install it from this public GitHub repository:

```sh
claude plugin marketplace add carlosjzflores69x/screeny-mcscreenface
claude plugin install screeny-studio@screeny-mcscreenface
```

Or, to try the plugin from a local checkout for one Claude Code session, run `claude --plugin-dir .` from the repository root. The plugin provides Claude Code instructions; it does not install Claude Code itself.

## Project notes

- React, TypeScript, and Vite
- Frontend-only; no account, backend, or external data source
- Sample catalog lives in `src/data.ts`
- Claude Code plugin metadata and marketplace are in `.claude-plugin/`
- MIT licensed; see [LICENSE](LICENSE)

## Contributing

Issues and pull requests are welcome. Keep new sample entries clearly fictional and use original or openly licensed artwork.
