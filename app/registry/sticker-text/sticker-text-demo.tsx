"use client"

import { StickerText } from "@/components/spectrumui/sticker-text"

export default function StickerTextDemo() {
  return <div className="flex min-h-80 items-center justify-center px-5 py-8 text-center text-neutral-950 dark:text-white"><StickerText text="AI Agents" stickers={["🚀", "✨", "🪩", "🧡"]} peelDelay={3200} /></div>
}
