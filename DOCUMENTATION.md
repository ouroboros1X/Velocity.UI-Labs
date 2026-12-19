# Documentation coverage

Open [the documentation](/docs) or use the book link on a library card. Each example has a stable /docs/<registry-id> destination. Families share navigation and retain their existing library routes.

The current registry has 227 component families and 137 block families. Source-backed documentation is available for 139 component families and all 137 block families. The remaining 88 component families are external references only. Across variants there are 308 local examples and 114 external references.

The generated source-backed pages include source files, dependency commands, usage snippets, extracted public signatures and defaults, composition and implementation details. They require further editorial review of behavior, limitations, accessibility and responsive guidance before they can be marked fully complete. External references lack local source and cannot provide local setup or API documentation.

## Maintenance

Run `node build-examples.mjs && node build-docs.mjs` after changing the registry or source. The development, test and build scripts do this automatically.

Run `npm run docs:check` for registry mappings, source paths and literal documentation links. Run `npm run docs:check-examples` to also type-check the generated usage snippets. Results and per-example status are recorded in [the coverage report](content/docs-coverage.json). The report deliberately leaves the complete count at zero until editorial review is recorded.

The production webpack build and npm test passed. Chrome checks covered documentation search, source viewing, clipboard copying, a block variant and preview, and mobile navigation and overflow. These checks do not cover every interaction or establish accessibility compliance.
