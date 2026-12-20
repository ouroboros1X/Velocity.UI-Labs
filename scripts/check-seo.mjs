import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const host = process.env.WEBSITE_URL || "http://127.0.0.1:3002"
const canonical = (process.env.NEXT_PUBLIC_SITE_URL || "https://velocity-ui-labs.vercel.app").replace(/\/$/, "")
const json = id => JSON.parse(readFileSync("content/docs/" + id + ".json", "utf8"))
async function get(path) {
  const response = await fetch(host + path, { headers: { "user-agent": "Googlebot" } })
  assert.equal(response.status, 200, path)
  return response.text()
}
const xml = await get("/sitemap.xml")
const links = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
const urls = new Set(links)
assert.equal(urls.size, links.length)
assert((await get("/robots.txt")).includes("Sitemap: " + canonical + "/sitemap.xml"))
const variants = json("index").flatMap(f => json(f.id).variants)
const expected = variants.filter(v => v.source && !v.external)
assert.deepEqual(new Set(links.filter(x => x.includes("/docs/") && !x.includes("/guide/"))),
  new Set(expected.map(v => canonical + "/docs/" + v.id)))
const titles = new Set()
for (const path of ["/", "/mcp", "/docs/guide/installation", "/docs/ace-sparkles", "/docs/avatar-stack", "/docs/shadcn-avatar", "/docs/loading-state"]) {
  assert(urls.has(canonical + path), path)
  const html = await get(path)
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert(title && !titles.has(title), path)
  titles.add(title)
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href, canonical + path, path)
  assert(html.includes('name="description" content="'), path)
  assert(!html.includes('name="robots" content="noindex'), path)
  if (path.startsWith("/docs/") && !path.includes("/guide/")) {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
    assert.equal(data["@graph"][0].url, canonical + path)
    assert.equal(data["@graph"][1]["@type"], "BreadcrumbList")
  }
}
for (const path of ["/demo?item=ace-sparkles", "/velocity-1", "/docs/" + variants.find(v => v.external).id]) {
  assert((await get(path)).includes('name="robots" content="noindex'), path)
}
console.log(urls.size, "unique sitemap URLs,", expected.length, "local docs,", titles.size, "metadata checks and 3 noindex checks passed")
