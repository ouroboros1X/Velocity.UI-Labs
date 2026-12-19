"use client"

import { TweetCard } from "@/components/spectrumui/tweet-card"

export default function TweetCardDemo() {
  return (
    <TweetCard
      authorName="Velocity Labs"
      handle="velocityui"
      body="Just shipped 199+ composable React components with full shadcn registry JSON, TypeScript exports, dark mode and MCP discovery."
      media={
        <div className="bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-purple-500/15 p-4 text-xs font-medium text-neutral-700 dark:text-neutral-300">
          npx shadcn@latest add @spectrumui/globe-3d
        </div>
      }
      className="mx-auto"
    />
  )
}
