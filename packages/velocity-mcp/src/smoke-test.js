import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./index.js", import.meta.url));
const client = new Client({ name: "velocity-mcp-smoke", version: "0.2.0" });
const transport = new StdioClientTransport({ command: process.execPath, args: [script] });
await client.connect(transport);

const tools = await client.listTools();
if (tools.tools.length !== 5) throw new Error(`Expected 5 read-only tools, got ${tools.tools.length}`);

const search = await client.callTool({ name: "search_components", arguments: { query: "slider", kind: "component", limit: 5 } });
const data = JSON.parse(search.content[0].text);
if (!data.results.length || data.results.some((item) => item.kind !== "component")) throw new Error("Search returned invalid results");

const cats = JSON.parse((await client.callTool({ name: "list_categories", arguments: {} })).content[0].text);
if (!cats.categories.length) throw new Error("list_categories returned empty");

const plan = JSON.parse((await client.callTool({ name: "get_install_plan", arguments: { id: "alpha-slider" } })).content[0].text);
if (plan.id !== "alpha-slider" || !plan.registryResource) throw new Error("get_install_plan failed for alpha-slider");

const rec = JSON.parse((await client.callTool({ name: "recommend_for_task", arguments: { task: "pricing table and checkout summary", limit: 5 } })).content[0].text);
if (!rec.recommendations.length) throw new Error("recommend_for_task returned empty");

const resources = await client.listResources();
if (!resources.resources.some((resource) => resource.uri === "velocity://registry")) throw new Error("Registry resource missing");
const registryResource = await client.readResource({ uri: "velocity://registry" });
const registry = JSON.parse(registryResource.contents[0].text);
for (const item of registry.entries) {
  const response = await client.callTool({ name: "get_component", arguments: { id: item.id } });
  if (response.isError) throw new Error(`Unresolvable registry ID: ${item.id}`);
}

console.log(`Resolved all ${registry.entries.length} registry entries through MCP`);
console.log(`MCP smoke test passed: ${tools.tools.length} tools, ${cats.categories.length} categories, ${data.results.length} search results, registry resource available`);
await client.close();
