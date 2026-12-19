#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListResourcesRequestSchema, ReadResourceRequestSchema, ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
const { pkgRegistry, allEntries } = existsSync(new URL("../workspace.js", import.meta.url))
  ? await import("../workspace.js")
  : JSON.parse(await readFile(new URL("../snapshot/registry.json", import.meta.url), "utf8"));
const entryMap = new Map(allEntries.map(entry => [entry.id, entry]));
const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const server = new Server({ name: manifest.name, version: manifest.version }, { capabilities: { resources: {}, tools: {} } });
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
      npmInstall: entry.importPath ? "npm install velocity-ui-labs" : null,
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
