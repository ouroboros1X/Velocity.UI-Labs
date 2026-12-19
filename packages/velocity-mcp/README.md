# Velocity UI MCP (`@velocity-ui-labs/mcp`)

A read-only Model Context Protocol (MCP) server backed by the canonical Velocity UI component and block registries (`packages/velocity-ui-labs/registry.json` + `registry.json`). It exposes the full catalog as `velocity://registry` and provides five discovery and planning tools.

## Tools

| Tool | Purpose | Key Arguments |
| --- | --- | --- |
| `search_components` | Search components and blocks by keyword, kind, or category | `query`, `kind?` (`component` \| `block`), `category?`, `limit?` |
| `get_component` | Retrieve full documentation, exports, variants, and examples | `id` |
| `list_categories` | List all component/block categories with live counts | `kind?` (`component` \| `block`) |
| `get_install_plan` | Resolve npm import path, registry JSON URL, and dependencies | `id` |
| `recommend_for_task` | Rank matching components and blocks for a UI task description | `task`, `limit?` |

## Resource

- `velocity://registry` (`application/json`) — Complete canonical metadata for all registered components and blocks.

## Run locally

From the workspace root:

```sh
node packages/velocity-mcp/src/index.js
```

### Client configuration (Claude Desktop / Cursor / Codex / Antigravity)

```json
{
  "mcpServers": {
    "velocity-ui": {
      "command": "node",
      "args": ["/absolute/path/to/ui-libraray/packages/velocity-mcp/src/index.js"]
    }
  }
}
```

Or when installed via npm (`@velocity-ui-labs/mcp`):

```json
{
  "mcpServers": {
    "velocity-ui": {
      "command": "npx",
      "args": ["-y", "@velocity-ui-labs/mcp"]
    }
  }
}
```

## Validate

```sh
npm run mcp:smoke
```
