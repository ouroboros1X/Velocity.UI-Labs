import { readFamily, searchable } from "./docs/document"
import type { MetadataRoute } from "next"
import index from "@/content/docs/index.json"
import { guides } from "./docs/guides"
import { siteUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/mcp", "/widgets", ...guides.map(g => "/docs/guide/" + g.id),
    ...index.flatMap(f => readFamily(f.id).variants.filter(searchable).map(v => "/docs/" + v.id))]
  return [...new Set(paths)].map(path => ({ url: siteUrl + path }))
}
