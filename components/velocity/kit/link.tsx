"use client"
import { Link } from "@heroui/react"
import "./kit.css"

export default function LinkDemo({ title = "Link" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <Link href="https://react.dev/learn" target="_blank" rel="noreferrer">
        Learn React ↗
      </Link>
    </section>
  )
}
