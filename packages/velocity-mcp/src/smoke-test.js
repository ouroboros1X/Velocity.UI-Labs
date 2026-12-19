import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";
const script = fileURLToPath(new URL("./index.js", import.meta.url));
const client = new Client({ name: "velocity-mcp-smoke", version: "0.1.0" });
const transport = new StdioClientTransport({ command: process.execPath, args: [script] });
await client.connect(transport);
const tools = await client.listTools();
if (tools.tools.length !== 2) throw new Error("Expected two read-only tools");
const search = await client.callTool({ name: "search_components", arguments: { query: "button", kind: "component", limit: 5 } });
const data = JSON.parse(search.content[0].text);
if (!data.results.length || data.results.some(item => item.kind !== "component")) throw new Error("Search returned invalid results");
const detail = await client.callTool({ name: "get_component", arguments: { id: data.results[0].id } });
if (!detail.content[0].text.includes('"importPath"')) throw new Error("Detail missing import path");
const resources = await client.listResources();
if (!resources.resources.some(resource => resource.uri === "velocity://registry")) throw new Error("Registry resource missing");
const registryResource = await client.readResource({ uri: "velocity://registry" });
const registry = JSON.parse(registryResource.contents[0].text);
for (const item of registry.entries) {
  const response = await client.callTool({ name: "get_component", arguments: { id: item.id } });
  if (response.isError) throw new Error(`Unresolvable registry ID: ${item.id}`);
  const resolved = JSON.parse(response.content[0].text);
  if (resolved.id !== item.id || resolved.importPath !== item.importPath) throw new Error(`Invalid detail for ${item.id}`);
}
console.log(`Resolved all ${registry.entries.length} registry entries through MCP`);
console.log(`MCP smoke test passed: ${tools.tools.length} tools, ${data.results.length} search results, registry resource available`);
await client.close();
