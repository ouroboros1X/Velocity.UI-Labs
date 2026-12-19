#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListResourcesRequestSchema, ReadResourceRequestSchema, ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const registryPath = path.join(workspace, "packages/velocity-ui-labs/registry.json");
const registry = JSON.parse(await readFile(registryPath, "utf8"));
const server = new Server({ name: "velocity-ui-labs", version: "0.1.0" }, { capabilities: { resources: {}, tools: {} } });
const text = value => ({ content: [{ type: "text", text: JSON.stringify(value, null, 2) }] });
const publicEntry = ({ id, name, kind, description, category, tags, importPath, exports, documentation, props, variants, examples, dependencies, styles, client, related, provenance }) => ({ id, name, kind, description, category, tags, importPath, exports, documentation, props, variants, examples, dependencies, styles, client, related, provenance });
server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: [{ uri: "velocity://registry", name: "Velocity component registry", description: "Generated public metadata for Velocity components and blocks", mimeType: "application/json" }] }));
server.setRequestHandler(ReadResourceRequestSchema, async request => {
  if (request.params.uri !== "velocity://registry") throw new Error("Unknown resource");
  return { contents: [{ uri: request.params.uri, mimeType: "application/json", text: JSON.stringify({ schemaVersion: registry.schemaVersion, package: registry.package, entries: registry.entries.map(publicEntry) }) }] };
});
server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: [
  { name: "search_components", description: "Search the Velocity UI component and block registry by name, category, description or tag.", inputSchema: { type: "object", properties: { query: { type: "string", description: "Search terms" }, kind: { type: "string", enum: ["component", "block"] }, limit: { type: "number", description: "Maximum results, 1–50" } }, required: ["query"] } },
  { name: "get_component", description: "Get public documentation, exports, dependencies and examples for a Velocity registry item by stable ID.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } }
] }));
server.setRequestHandler(CallToolRequestSchema, async request => {
 const { name, arguments: args = {} } = request.params;
 if (name === "get_component") {
   const entry = registry.entries.find(item => item.id === args.id);
   return entry ? text(publicEntry(entry)) : { isError: true, content: [{ type: "text", text: `No registry item found for ${String(args.id)}` }] };
 }
 if (name === "search_components") {
   const words = String(args.query ?? "").toLowerCase().trim().split(/\s+/).filter(Boolean);
   const limit = Math.max(1, Math.min(50, Math.floor(Number(args.limit) || 20)));
   const results = registry.entries.filter(item => !args.kind || item.kind === args.kind).map(item => {
     const haystack = [item.id, item.name, item.category, item.description, ...(item.tags ?? [])].join(" ").toLowerCase();
     return { item, score: words.reduce((score, word) => score + (haystack.includes(word) ? 1 : 0), 0) };
   }).filter(match => match.score === words.length).sort((a,b) => b.score-a.score || a.item.name.localeCompare(b.item.name)).slice(0,limit).map(match => publicEntry(match.item));
   return text({ count: results.length, results });
 }
 throw new Error(`Unknown tool: ${name}`);
});
await server.connect(new StdioServerTransport());
