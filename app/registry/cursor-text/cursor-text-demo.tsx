"use client"

import { CollaboratorCursorText as CursorText } from "@/components/spectrumui/cursor-text"

export default function CursorTextDemo() {
  return <div className="flex min-h-72 items-center justify-center px-8 py-10 text-neutral-950 dark:text-white"><CursorText text="Humans" fontSize="clamp(3rem,9vw,6rem)" messages={["Nice work", "Ship it", "Looks good"]} /></div>
}
