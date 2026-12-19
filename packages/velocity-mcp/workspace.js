import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const pkgRegistryPath = path.join(workspace, "packages/velocity-ui-labs/registry.json");
const webRegistryPath = path.join(workspace, "registry.json");
const compCatalogPath = path.join(workspace, "content/component-catalog.json");
const blkCatalogPath = path.join(workspace, "content/block-catalog.json");

const pkgRegistry = JSON.parse(await readFile(pkgRegistryPath, "utf8"));
const webRegistry = existsSync(webRegistryPath) ? JSON.parse(await readFile(webRegistryPath, "utf8")) : { items: [] };
const compCatalog = existsSync(compCatalogPath) ? JSON.parse(await readFile(compCatalogPath, "utf8")) : [];
const blkCatalog = existsSync(blkCatalogPath) ? JSON.parse(await readFile(blkCatalogPath, "utf8")).blocks ?? [] : [];

const compMeta = new Map(compCatalog.map((c) => [c.slug, c]));
const blkMeta = new Map(blkCatalog.map((b) => [b.slug, b]));

const entryMap = new Map();
for (const entry of pkgRegistry.entries) {
  entryMap.set(entry.id, entry);
}

for (const item of webRegistry.items ?? []) {
  if (entryMap.has(item.name)) continue;
  const isBlock = item.type === "registry:block";
  const meta = isBlock ? blkMeta.get(item.name) : compMeta.get(item.name);
  entryMap.set(item.name, {
    id: item.name,
    name: item.title || meta?.name || item.name,
    kind: isBlock ? "block" : "component",
    description: item.description || meta?.description || "",
    category: meta?.category || (isBlock ? "blocks" : "components"),
    tags: [isBlock ? "block" : "component", meta?.category].filter(Boolean),
    importPath: null,
    exports: [],
    documentation: isBlock ? `#block/${item.name}` : `#ui/${item.name}`,
    props: [],
    variants: meta?.variants ?? [],
    examples: [],
    dependencies: [],
    styles: [],
    client: true,
    related: [],
    provenance: { source: item.files?.[0]?.path ?? "", license: null },
  });
}

const allEntries = [...entryMap.values()];
export { pkgRegistry, allEntries }
