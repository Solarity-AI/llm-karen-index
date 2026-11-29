# QA Catalog

- F-1: Leaderboard & Model Pages Design, UI and UX
- S-1 (F-1, Common): Visitors on phone (360x780) and desktop (1536x960) compare and sort all leaderboard metrics with URL-persisted sort state
- T-1 (S-1): Unlock full leaderboard columns on mobile inside horizontal scroll box, add sort affordances and right-aligned tabular numbers, and persist sort in URL
- QA-1 (S-1, feature): Mobile leaderboard keeps all 5 numeric comparison columns visible inside scrollable .board instead of display:none, while hiding only the redundant meter bar column
- QA-2 (S-1, feature): Leaderboard reads and updates URL ?sort= and ?dir= query state, shows unsorted affordance arrows, and right-aligns numeric comparison columns

## Runs

### Run 2026-11-29-01-14-321b

| Case | Before | After | Work item |
| --- | --- | --- | --- |
| QA-1 | fail (expected) | pass | T-1 |
| QA-2 | fail (expected) | pass | T-1 |
