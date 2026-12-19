"use client"

"use client"

import { useState } from "react"
import { BendingMarquee } from "@/components/spectrumui/bending-marquee"

const photos = [1, 2, 3, 4, 5, 6].map(number => ({
  src: "/product/product" + number + ".jpg",
  alt: "Studio collection, edition " + number,
}))

export default function BendingMarqueeDemo() {
  const [showPhotos, setShowPhotos] = useState(false)
  const [paused, setPaused] = useState(false)
  return <div className="flex min-h-64 flex-col justify-center gap-8 overflow-hidden py-10 text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-5xl">
    <div className="flex flex-wrap justify-center gap-2 px-4 text-sm font-normal">
      <button type="button" aria-pressed={showPhotos} onClick={() => setShowPhotos(value => !value)} className="rounded-md border px-3 py-1.5">Photo wall</button>
      <button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)} className="rounded-md border px-3 py-1.5">Pause motion</button>
    </div>
    <BendingMarquee items={["Design systems", "Motion studies", "Good interfaces"]} images={showPhotos ? photos : undefined} duration={28} rows={showPhotos ? 2 : 1} bend={30} paused={paused} />
  </div>
}
