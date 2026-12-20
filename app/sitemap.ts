import { existsSync } from "node:fs"
import type { MetadataRoute } from "next"
import index from "@/content/docs/index.json"
import { guides } from "./docs/guides"
import { siteUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/mcp", ...guides.map(g => "/docs/guide/" + g.id),
    ...index.flatMap(f => f.variants.filter(v => existsSync(process.cwd() + "/public/examples/" + v.id + ".json")).map(v => "/docs/" + v.id))]
  return [...new Set(paths)].map(path => ({ url: siteUrl + path }))
}
