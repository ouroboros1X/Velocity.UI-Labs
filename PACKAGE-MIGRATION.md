# Velocity UI package migration

## Status

`velocity-ui-labs@0.1.0` is a private, unpublished local candidate. The complete catalog migration is **unfinished**. Do not publish this candidate without explicit release approval.

## Coverage

The catalog contains 227 component families and 137 block families, with 422 examples and variants in total. The candidate packages 118 component entries and 92 block entries.

Of the component families, 80 have all catalog entries packaged, 19 are partially packaged, and 128 are unported. Of the block families, 92 are packaged and 45 are unported. The 99 represented component families include the 19 partial families. There are 212 unpackaged entries, of which 195 are blocked and 17 are pending implementation or verification.

[The reconciled checklist](content/migration-checklist.json) maps every catalog ID to its family, implementation, export, documentation, provenance, status and specific blocker. The [catalog inventory](content/package-migration.json) retains source and dependency details. A packaged family is not necessarily comprehensively interaction-tested.

## Pipeline and licensing

Preparation validates registry records, protects generated files using ownership hashes, removes only tracked obsolete outputs, and preserves authored per-entry documentation. ESM and declarations are emitted with explicit subpaths and client directives. Tailwind 4 styles are opt-in. Run the deterministic preparation check to compare two complete generations.

The shipped upstream graph contains 100 exact pinned Apache-licensed files, one reviewed modification and 51 pinned MIT adaptations. Four authored source modules supply independent implementations. Attribution and license texts are retained under `packages/velocity-ui-labs/licenses`. External-only entries and source without verified reuse rights need licensed source or independent implementation. The checklist records resolution options for each item.

## Verification

[Package verification](content/package-verification.json), [Next verification](content/next-verification.json), and [bundle measurements](content/bundle-measurements.json) record the tested artifact and environments. Compare their checksums before relying on a result. The Vite check installs the tarball in a clean consumer, checks exports, types and SSR for every packaged example, and builds for production. Package browser coverage is limited to nine entries in the separately tested Next fixture. [Website verification](content/website-verification.json) records the production site checks. Vite emits client-directive warnings while bundling; the separate Next webpack build and hydration checks passed.

## Local commands

```sh
npm install
npm test
npm run package:determinism
npm run package:verify
npm run package:verify:next
npm run build -- --webpack
npm install ./artifacts/velocity-ui-labs-0.1.0.tgz
```

The consumer checks require network access for dependencies. The Next browser check requires Chrome at `/usr/bin/google-chrome` or `CHROME_PATH`. Install the tarball from a separate consumer project using its absolute path.

## Release

The public npm registry returned 404 for the unscoped name at the latest check. This does not establish ownership. Maintainer identity, repository, distribution access and release tag require owner confirmation. See [release status](content/release-status.json). Publication readiness is **no** while catalog migration and licensing remain unresolved.
