"use client"
import { useEffect } from "react"
import { base } from "../routes"

export default function LegacyColorLink() {
  useEffect(() => {
    const path = location.pathname.split("/").slice(2).filter(Boolean).join("/")
    location.replace("/" + base + (path || "generate") + location.search)
  }, [])
  return <a href={"/" + base + "generate"}>Open Velocity UI color tools</a>
}
