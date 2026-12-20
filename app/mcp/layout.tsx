import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata("MCP Server", "Connect your AI coding assistant to Velocity UI’s component and block registry.", "/mcp")

export default function McpLayout({ children }: { children: React.ReactNode }) {
  return children
}
