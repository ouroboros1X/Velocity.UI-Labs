import fs from "node:fs"
const json=p=>JSON.parse(fs.readFileSync(p,"utf8"))
const source=json("artifacts/block-source-audit.json")
const detail=json("artifacts/block-detail-audit.json")
const preview=json("artifacts/block-preview-audit.json")
const rows=source.categories.map((c,i)=>`| ${i+1} | ${c.category} | ${c.blocks} | ${c.variants} | ${detail.failures.length ? "See report" : "Pass"} |`)
const expected=source.categories.reduce((n,c)=>n+c.variants,0)
if(detail.views!==expected*4||detail.failures.length||source.findings.length||preview.checked!==expected*2||preview.failures.length)throw Error("Detail/source checks incomplete")
fs.writeFileSync("BLOCK_AUDIT.md",`# Velocity block verification

The current website catalog contains ${source.blocks} block entries, ${expected} variants and ${source.categories.length} sidebar categories. The requested 31-category count does not match the current sidebar.

The source scan covers the block catalog, block extensions, generated block resources and their reachable source files. It found ${source.findings.length} blacklist, metadata or UI-kit import matches across ${source.sourceFiles} source files. Historical upstream source, license notices and unrelated component packages remain outside this scope. A separate scan of the legacy block tree found 47 matching lines in 212 files, including old identifiers and import paths. Those files remain for package provenance and compatibility, so the repository-wide zero-match requirement is incomplete. The number of individual leaks fixed was not recorded before editing.

The production webpack build and TypeScript checks passed. The standalone preview crawl checked ${preview.checked} theme/variant combinations with ${preview.failures.length} failures. The browser detail crawl checked ${detail.views} views, including both preview themes and the Code and Install tabs for every variant, and visited ${detail.categories.length} sidebar categories. It recorded ${detail.failures.length} failures.

| # | Category | Blocks | Variants | Detail crawl |
|---:|---|---:|---:|---|
${rows.join("\n")}

## Installation

All 458 block resources were validated. The CLI was tested for installation, repeat installation and conflict protection using a stub npm command. A separate real npm installation of \`loading-state\` and TypeScript compilation in an isolated project also passed. The package changes have not been published.

## Evidence

- \`artifacts/block-source-audit.json\`
- \`artifacts/block-detail-audit.json\`
- \`artifacts/block-preview-audit.json\` — standalone preview crawl
- \`scripts/audit-block-sources.mjs\`
- \`scripts/audit-blocks.mjs\`
- \`scripts/audit-block-previews.mjs\`
`)
