"use client"
import { paint, read, initial, tokens } from "../velocity-1/engine"
import { useState, useEffect } from "react"
import { bySlug } from "../catalog"
import { Preview } from "../preview"
import { Toaster } from "@/components/shadcn/sonner"
import "../gallery.css"
export default function Demo() {
  const [params, set] = useState<URLSearchParams>()
  useEffect(() => set(new URLSearchParams(location.search)), [])
  const item = bySlug.get(params?.get("item") || "")
  const theme = params?.get("theme")
  useEffect(() => {
    if (theme !== "dark" && theme !== "light") return
    const root = document.documentElement
    const apply = () => {
      if (!root.classList.contains(theme)) {
        root.classList.remove("light", "dark")
        root.classList.add(theme)
      }
      root.style.colorScheme = theme
    }
    apply()
    const watch = new MutationObserver(apply)
    watch.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => watch.disconnect()
  }, [theme])
  if (!item) return null
  const state = params?.get("palette") ? read() || initial : null
  return (
    <div
      className="demo-root"
      data-item={item.slug}
      data-block={!!item.block}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest('a[href="#"]')) e.preventDefault()
      }}
    >
      {item.hero && <link rel="stylesheet" href="/examples/heroui.css" />}
      <Preview
        initial={params?.get("initial") || undefined}
        title={params?.get("title") || undefined}
        item={item}
        choice={Number(params?.get("choice")) || 0}
      />
      {state && (
        <style>
          {".demo-root .vx-kit{" +
            Object.entries(
              paint({
                ...tokens(state.p, theme ? theme === "dark" : document.documentElement.classList.contains("dark")),
                ...state.roles,
              }),
            )
              .map(([k, v]) => k + ":" + v)
              .join(";") +
            "}.vx-kit button.act{background:var(--primary);color:var(--on)}"}
        </style>
      )}
      <Toaster />
    </div>
  )
}
