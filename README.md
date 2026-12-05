# Regex Playground

**GitHub Pages:** [https://theduskydawn.github.io/regex-playground/](https://theduskydawn.github.io/regex-playground/)

An offline-first, browser-based JavaScript regular-expression learning environment. It runs entirely in the browser: no account, API key, server, analytics, or build step is required.

## Features

- Responsive dark interface with clearer navigation, accessible focus states, redesigned learning panels, example cards, and mobile-friendly layouts.

- Live JavaScript regex tester with highlighted matches, positions, numbered captures and named captures.
- Offline regex-to-plain-English reader directly beneath the pattern box, explaining common syntax and flags as you type.
- Visual Regex Builder with reorderable components, literals, character classes, groups, alternation, lookarounds, anchors and quantifiers.
- Step-by-step debugger that checks candidate start positions and displays matches, offsets, numbered captures and named captures.
- Global, ignore-case, multiline, dotAll, Unicode, sticky and indices flags.
- Replacement preview using JavaScript replacement syntax.
- Pattern explanations and live heuristic diagnostics for common mistakes and backtracking risks.
- 15 guided lessons, searchable syntax reference, practical recipe collection, and a searchable library of 120 runnable examples across 12 categories.
- A searchable example cookbook with category filters, instant playground loading, and a prominent browse entry point.
- Progressive written-regex challenge tracks: four Beginner, four Intermediate, and four Advanced tasks. Complete each tier to unlock the next; solutions, hints, test cases, and device-local saved progress are included.
- Multiple-choice challenges with explanations and a running score.
- Save patterns locally; import and export JSON backups.
- Installable progressive web app with service-worker caching and offline shell support.

## Run locally

Serve this directory over HTTP (service workers require a secure context; localhost is treated as secure):

```sh
python -m http.server 8000
```

Open http://localhost:8000.

## Deploy to GitHub Pages

1. Open repository **Settings → Pages**.
2. If Pages has not been enabled yet, choose **GitHub Actions** under **Build and deployment** and save. This one-time setting must be done by a repository owner; the GitHub Actions token in this project cannot create the Pages site.
3. The workflow in `.github/workflows/pages.yml` deploys automatically on pushes to `main`; it can also be started manually from the Actions tab.
4. After the workflow succeeds, open the Pages URL shown in the workflow deployment summary.

All asset paths are relative, so the app works from a GitHub Pages project subpath.

## Run automated tests

Requires Node.js 18 or later. The app itself does not require Node.

```sh
npm test
```

The test suite exercises representative JavaScript regex syntax, flags, captures, replacement behavior, Unicode matching, zero-width matches, invalid patterns, visual-builder compilation and validation, debugger trace generation, and plain-English pattern explanations.

## Compatibility and safety

The playground uses the browser's native JavaScript `RegExp` implementation, not PCRE. Syntax support depends on the visitor's browser. User patterns and saved data remain in the browser. LocalStorage is used for saved patterns and lesson progress.

The diagnostics are educational heuristics, not a formal complexity analyzer. Regexes with catastrophic backtracking can freeze a page on large inputs. Avoid running untrusted complex patterns or very large test strings. This static app cannot impose a reliable timeout on the browser's native regex engine.

## License

MIT
