# QA Catalog

- F-1: Leaderboard & Model Pages Design, UI and UX
- S-1 (F-1, Common): Visitors on phone (360x780) and desktop (1536x960) compare and sort all leaderboard metrics with URL-persisted sort state
- T-1 (S-1): Unlock full leaderboard columns on mobile inside horizontal scroll box, add sort affordances and right-aligned tabular numbers, and persist sort in URL
- QA-1 (S-1, feature): Mobile leaderboard keeps all 5 numeric comparison columns visible inside scrollable .board instead of display:none, while hiding only the redundant meter bar column
- QA-2 (S-1, feature): Leaderboard supports URL ?sort= and ?dir= query state, shows unsorted affordance arrows, and right-aligns numeric comparison columns
- S-2 (F-1, Common): Visitors grasp how all 10 flagship models compare at a glance via self-hosted SVG lab marks, an editorial 0-100 Karen Score bar chart with behavioral thresholds, and a diverging average-centered index chart
- T-2 (S-2): Add labIcon SVG marks, scoreChart with behavioral reference lines on index.html, and divergenceChart on index.html and model.html
- QA-3 (S-2, feature): labIcon renders self-hosted inline SVGs for all 10 companies with no pink/magenta or external URLs, and scoreChart renders all 7 scored bars, behavioral reference thresholds, and 3 unranked model chips
- QA-4 (S-2, feature): divergenceChart centers bars on the scored-board mean, separates above-average vs below-average models, and marks the active model on model.html

## Runs

### Run 2026-11-29-01-14-321b

| Case | Before | After | Work item |
| --- | --- | --- | --- |
| QA-1 | fail (expected) | pass | T-1 (#12) |
| QA-2 | fail (expected) | pass | T-1 (#12) |
| QA-3 | fail (expected) | pass | T-2 |
| QA-4 | fail (expected) | pass | T-2 |
