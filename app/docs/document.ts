import { readFileSync } from "node:fs"
import { cache } from "react"
import { notFound } from "next/navigation"
import index from "@/content/docs/index.json"
import type { DocFamily, DocVariant } from "./types"

const families = new Map(index.flatMap(f => f.variants.map(v => [v.id, f.id] as const)))

export function readFamily(id: string): DocFamily {
  return JSON.parse(readFileSync(process.cwd() + "/content/docs/" + id + ".json", "utf8"))
}

export const searchable = (variant: DocVariant) => Boolean(variant.source && !variant.external)

export const getDocument = cache((id: string) => {
  const family = families.get(id)
  if (!family) notFound()
  const doc = readFamily(family)
  const variant = doc.variants.find(v => v.id === id)
  if (!variant) notFound()
  const name = doc.variants.length > 1 ? doc.name + " — " + variant.label : doc.name
  const title = name + " React " + (doc.block ? "Block" : "Component")
  const detail = variant.description?.trim() || variant.packageInfo?.purpose
  const description = searchable(variant)
    ? (detail ? name + " for React. " + detail : `Explore ${name} in ${doc.category}. Preview the React example, check its dependencies and copy the TypeScript source into your project.`)
    : `View the ${name} example in Velocity UI’s ${doc.category} collection.`
  return { doc, variant, title, description }
})
