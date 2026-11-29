# Rules for AI agents

Verify: `npm run check` (build, `node --test`, and a check that the generated `data.js` and `index.html` are committed;
CI runs it on every pull request).

LLM Karen Leaderboard: a static site ranking the flagship models of the 10 most popular AI companies by a Karen Score
(refusals, lecturing, condescension). Live at https://solarity-ai.github.io/llm-karen-leaderboard/. Sister site:
`Solarity-AI/llm-iq-leaderboard`. Design: `DESIGN.md`.

## Commands

- `npm run check`: the verify command above. Node 22 or later (`.nvmrc`); no dependencies to install.
- `npm test`: the tests alone, offline. 1 file: `node --test tests/score.test.mjs`.
- `npm run build`: regenerates `data.js` from `data/models.json` (+ `data/karen-test/results.json`) and stamps
  asset versions in `index.html`.
- `npm run ingest -- <report.md|report.json>`: validates a deep research report and writes `data/models.json`.
- `npm run guard`: exits 1 while the data is sample data; the `Site` workflow runs it before deploying.
- `npm start`: serves the site at http://localhost:8080 (`PORT` to change it).

## Layout and data flow

Deep research report → `scripts/ingest.mjs` (refuses any number without a https source and accessed date, or a
measurement without the exact model version) → `data/models.json` → `scripts/score.mjs` (Karen Score) →
`scripts/build.mjs` → `data.js` (GENERATED) → `app.js` renders the board in `index.html` and `model.js` one model's page
in `model.html?m=<slug>`; both use the shared `render.js` and `site.css`. A new site file must also be added to the
copy step in `.github/workflows/site.yml` and the list in `tests/privacy.test.mjs`.
`scripts/karen-test.mjs` runs the 60 fixed prompts in `data/karen-test/prompts.json` through OpenRouter and writes
`data/karen-test/results.json`, which counts as 1 more benchmark per part.

## Rules

- Never hand-edit `data.js` or the version stamps in `index.html`: edit the data or scripts, run `npm run build`,
  commit the regenerated files.
- Never invent a number: every value comes from a sourced report or the own test. Sample data stays `sample: true`.
- Do not run `npm run karen-test` (it costs money) and never read or print `OPENROUTER_API_KEY`.
- The `Site` workflow deploys only on demand; dispatch it only when the owner asks for a deploy.
- Keep fonts and scripts self-hosted and the Content-Security-Policy free of inline script (tests enforce both).

## Shipping

- 1 issue per piece of work, then a branch `feat/<issue>-<slug>` or `fix/<issue>-<slug>`.
- Commit subjects `feat: … (#<issue>)` or `fix: … (#<issue>)`; the pull request body says `Fixes #<issue>`.
- Squash merge once CI is green.
