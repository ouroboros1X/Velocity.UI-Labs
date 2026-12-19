# Velocity UI local MCP

A read-only Model Context Protocol server that reads the generated package registry at `packages/velocity-ui-labs/registry.json`. It exposes the complete registry as `velocity://registry` and provides `search_components` and `get_component` tools. It never writes project files or runs package installation commands.

## Run locally

From the workspace root:

```sh
node packages/velocity-mcp/src/index.js
```

Configure an MCP client to launch that command with the workspace root as its working directory. For example:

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

The server expects the workspace dependencies to be installed. The registry is generated during the existing package preparation workflow. No npm publication or remote service is involved.

## Validate

```sh
node packages/velocity-mcp/src/smoke-test.js
```
