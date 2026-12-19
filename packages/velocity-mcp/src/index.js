#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListResourcesRequestSchema, ReadResourceRequestSchema, ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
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
    importPath: `velocity-ui-labs/${item.name}`,
    exports: [],
    documentation: isBlock ? `#block/${item.name}` : `#ui/${item.name}`,
    props: [],
    variants: meta?.variants ?? [],
    examples: [],
    dependencies: [],
    styles: [],
    client: true,
    related: [],
    provenance: { source: item.files?.[0]?.path ?? "", license: "Apache-2.0" },
  });
}

const allEntries = [...entryMap.values()];
const server = new Server({ name: "velocity-ui-labs", version: "0.2.0" }, { capabilities: { resources: {}, tools: {} } });
const text = (value) => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });
const publicEntry = ({ id, name, kind, description, category, tags, importPath, exports, documentation, props, variants, examples, dependencies, styles, client, related, provenance }) => ({
  id, name, kind, description, category, tags, importPath, exports, documentation, props, variants, examples, dependencies, styles, client, related, provenance,
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: "velocity://registry",
      name: "Velocity component and block registry",
      description: `Canonical public metadata for ${allEntries.length} Velocity UI components and blocks`,
      mimeType: "application/json",
    },
  ],
}));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  if (request.params.uri !== "velocity://registry") throw new Error("Unknown resource");
  return {
    contents: [
      {
        uri: request.params.uri,
        mimeType: "application/json",
        text: JSON.stringify({
          schemaVersion: pkgRegistry.schemaVersion,
          package: pkgRegistry.package,
          totalEntries: allEntries.length,
          entries: allEntries.map(publicEntry),
        }),
      },
    ],
  };
});

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "search_components",
      description: "Search the Velocity UI component and block registry by name, category, description or tag.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search terms" },
          kind: { type: "string", enum: ["component", "block"] },
          category: { type: "string", description: "Optional category filter" },
          limit: { type: "number", description: "Maximum results, 1–50" },
        },
        required: ["query"],
      },
    },
    {
      name: "get_component",
      description: "Get public documentation, exports, dependencies and examples for a Velocity registry item by stable ID.",
      inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
    },
    {
      name: "list_categories",
      description: "List all component and block categories with item counts from the canonical Velocity registry.",
      inputSchema: {
        type: "object",
        properties: { kind: { type: "string", enum: ["component", "block"] } },
      },
    },
    {
      name: "get_install_plan",
      description: "Get npm/CLI installation commands, peer dependencies, and source file references for a Velocity item.",
      inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] },
    },
    {
      name: "recommend_for_task",
      description: "Recommend matching Velocity components and blocks for a natural-language UI/UX task.",
      inputSchema: {
        type: "object",
        properties: {
          task: { type: "string", description: "Describe the interface or feature you want to build" },
          limit: { type: "number", description: "Maximum recommendations, 1–20" },
        },
        required: ["task"],
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;

  if (name === "get_component") {
    const entry = entryMap.get(String(args.id ?? ""));
    return entry ? text(publicEntry(entry)) : { isError: true, content: [{ type: "text", text: `No registry item found for ${String(args.id)}` }] };
  }

  if (name === "search_components") {
    const words = String(args.query ?? "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    const cat = args.category ? String(args.category).toLowerCase() : null;
    const limit = Math.max(1, Math.min(50, Math.floor(Number(args.limit) || 20)));
    const results = allEntries
      .filter((item) => (!args.kind || item.kind === args.kind) && (!cat || String(item.category ?? "").toLowerCase() === cat))
      .map((item) => {
        const haystack = [item.id, item.name, item.category, item.description, ...(item.tags ?? [])].join(" ").toLowerCase();
        return { item, score: words.reduce((score, word) => score + (haystack.includes(word) ? 1 : 0), 0) };
      })
      .filter((match) => match.score === words.length)
      .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
      .slice(0, limit)
      .map((match) => publicEntry(match.item));
    return text({ count: results.length, results });
  }

  if (name === "list_categories") {
    const counts = new Map();
    for (const item of allEntries) {
      if (args.kind && item.kind !== args.kind) continue;
      const key = `${item.kind}:${item.category || "uncategorized"}`;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    const categories = [...counts.entries()]
      .map(([k, count]) => {
        const [kind, category] = k.split(":");
        return { kind, category, count };
      })
      .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category));
    return text({ totalEntries: allEntries.length, categories });
  }

  if (name === "get_install_plan") {
    const entry = entryMap.get(String(args.id ?? ""));
    if (!entry) return { isError: true, content: [{ type: "text", text: `No registry item found for ${String(args.id)}` }] };
    return text({
      id: entry.id,
      kind: entry.kind,
      npmInstall: "npm install velocity-ui-labs",
      importPath: entry.importPath,
      registryResource: `/r/${entry.id}.json`,
      dependencies: entry.dependencies ?? [],
      documentation: entry.documentation,
      provenance: entry.provenance ?? null,
    });
  }

  if (name === "recommend_for_task") {
    const words = String(args.task ?? "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2);
    const limit = Math.max(1, Math.min(20, Math.floor(Number(args.limit) || 8)));
    const scored = allEntries
      .map((item) => {
        const haystack = [item.id, item.name, item.category, item.description, ...(item.tags ?? [])].join(" ").toLowerCase();
        const hits = words.reduce((acc, w) => acc + (haystack.includes(w) ? 1 : 0), 0);
        return { item, hits };
      })
      .filter((x) => x.hits > 0)
      .sort((a, b) => b.hits - a.hits || a.item.name.localeCompare(b.item.name))
      .slice(0, limit)
      .map((x) => ({ score: x.hits, ...publicEntry(x.item) }));
    return text({ task: args.task, count: scored.length, recommendations: scored });
  }

  throw new Error(`Unknown tool: ${name}`);
});

await server.connect(new StdioServerTransport());
