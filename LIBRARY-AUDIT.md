# Velocity UI library audit

Date: 16 December 2026.

## Counting

The displayed total counts unique families in the local registry. A family has one primary category and one default route. Other examples in the family have their own routes and appear as variants. Blocks are counted separately. The current registry contains 227 component families, 137 block families and 422 example entries including variants and external references. Search results are displayed separately from the stable total. Saved IDs are resolved to families and deduplicated on load, with unknown IDs discarded.

Run `node audit-library.mjs` to regenerate [local integrity data](content/library-integrity.json). The script checks raw IDs, family membership, unique routes, category totals and downloadable source manifests. It also regenerates the historical source mapping used by `node audit-sources.mjs`. The latter compares public index URLs and names against local entries. A name match is only a candidate mapping.

## Reference scope

The project identifies [Spectrum UI](https://ui.spectrumhq.in/), [shadcn/ui](https://ui.shadcn.com/docs/components), [Aceternity UI](https://ui.aceternity.com/components), [HeroUI](https://heroui.com/docs/react/components) and [HeroUI Pro](https://heroui.pro/components). The historical audit also includes [HeroUI Pro v2](https://v2.heroui.pro/components). Public link snapshots are in [reference-indexes](content/reference-indexes/). The [coverage report](content/reference-coverage.json) records URL, candidate local route, status, variant uncertainty, license guidance and follow-up.

The public index review covers 411 linked entries, including some Aceternity collection pages and Spectrum documentation links. The 23 entries without a direct name match include 21 Aceternity collection links and two Spectrum documentation links. Collection pages need a separate inventory of individual examples. Public indexes may omit paginated or authenticated content. The historical v2 records remain in [the earlier audit](content/integration-audit.json); the current v2 catalog was not exhaustively rechecked.

No source equivalence has been established from matching names. The coverage report labels local candidates as partial or duplicate mappings. External thumbnail references have no local implementation. HeroUI Pro requires commercial terms. The open HeroUI and shadcn notices are in [licenses](licenses/). Check the applicable license and notices for each upstream implementation before reuse. Aceternity and Spectrum source provenance requires individual review.

## Validation scope

[Browser render results](content/browser-preview-audit.json) record local examples opened in Chrome. This is a render smoke check, including page errors, and does not establish interaction or visual parity. External thumbnails are excluded. All 308 local examples passed the render smoke check. The remaining 114 example entries are external references and were excluded. Compare behavior, variants, keyboard operation and responsive layouts against each upstream page before marking it verified.

The gallery browser check exercised category filtering, sorting, list view, saving and the mobile drawer. Desktop and mobile screenshots are in [review](review/). The isolated frame font API guard fixes an initialization error found during testing. Formal accessibility certification and comprehensive upstream interaction comparisons remain open.

The production build passed with the webpack compiler. The default Turbopack build stalled and was stopped. Production Chrome checks passed for accordion expansion, dialog opening, input editing, code copying, saved-item persistence and horizontal overflow at 375, 768, 1024 and 1440 pixels. These are representative interaction checks, and do not establish parity for the entire catalog.

Coverage summary — 386 partial, 23 missing, 2 blocked or unverified, 0 verified implementations. No new upstream implementation was reused during this audit. The missing links include collection and documentation pages whose individual examples still need inventory and license review.
