# Velocity block verification

The current website catalog contains 458 block entries, 764 variants and 21 sidebar categories. The requested 31-category count does not match the current sidebar.

The source scan covers the block catalog, block extensions, generated block resources and their reachable source files. It found 0 blacklist, metadata or UI-kit import matches across 1161 source files. Historical upstream source, license notices and unrelated component packages remain outside this scope. A separate scan of the legacy block tree found 47 matching lines in 212 files, including old identifiers and import paths. Those files remain for package provenance and compatibility, so the repository-wide zero-match requirement is incomplete. The number of individual leaks fixed was not recorded before editing.

The production webpack build and TypeScript checks passed. The standalone preview crawl checked 1528 theme/variant combinations with 0 failures. The browser detail crawl checked 3056 views, including both preview themes and the Code and Install tabs for every variant, and visited 21 sidebar categories. It recorded 0 failures.

| # | Category | Blocks | Variants | Detail crawl |
|---:|---|---:|---:|---|
| 1 | AI assistants | 57 | 111 | Pass |
| 2 | Pricing | 34 | 69 | Pass |
| 3 | Tables | 44 | 86 | Pass |
| 4 | Charts | 36 | 109 | Pass |
| 5 | Footers | 31 | 63 | Pass |
| 6 | Empty states | 39 | 92 | Pass |
| 7 | Marketing | 20 | 24 | Pass |
| 8 | Commerce | 28 | 32 | Pass |
| 9 | Accounts | 8 | 12 | Pass |
| 10 | Workspace | 19 | 23 | Pass |
| 11 | Productivity | 12 | 13 | Pass |
| 12 | Developer | 10 | 10 | Pass |
| 13 | Travel | 20 | 20 | Pass |
| 14 | Hospitality | 18 | 18 | Pass |
| 15 | Portfolio | 12 | 12 | Pass |
| 16 | Scheduling | 10 | 10 | Pass |
| 17 | Design | 16 | 16 | Pass |
| 18 | Editorial | 12 | 12 | Pass |
| 19 | Media | 12 | 12 | Pass |
| 20 | People | 10 | 10 | Pass |
| 21 | Collaboration | 10 | 10 | Pass |

## Installation

All 458 block resources were validated. The CLI was tested for installation, repeat installation and conflict protection using a stub npm command. A separate real npm installation of `loading-state` and TypeScript compilation in an isolated project also passed. The package changes have not been published.

## Evidence

- `artifacts/block-source-audit.json`
- `artifacts/block-detail-audit.json`
- `artifacts/block-preview-audit.json` — standalone preview crawl
- `scripts/audit-block-sources.mjs`
- `scripts/audit-blocks.mjs`
- `scripts/audit-block-previews.mjs`
