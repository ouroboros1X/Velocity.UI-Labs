"use client"

import { CircleGallery } from "@/components/spectrumui/circle-gallery"
import { useState } from "react"

const images = ["/product/product1.jpg", "/product/product2.jpg", "/product/product3.jpg", "/product/product4.jpg", "/product/product5.jpg", "/product/product6.jpg"].map((src, index) => ({ src, title: ["Form in focus", "Soft geometry", "Material study", "Warm reflections", "Quiet contrast", "A final detail"][index], subtitle: "A study in shape and light" }))

export default function CircleGalleryDemo() {
  const [autoplay, setAutoplay] = useState<"off" | "drift" | "step">("off")
  const [showNumbers, setShowNumbers] = useState(true)
  const [selected, setSelected] = useState<number | null>(null)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101014] text-white">
    <CircleGallery lightbox images={images} radiusPercent={35} itemWidth={190} itemHeight={240} autoplay={autoplay} interval={2600} snapToItem pauseOnHover wheel controls captions showNumbers={showNumbers} aria-label="Curved image gallery" onItemClick={index => setSelected(index)} />
    <div className="flex flex-wrap items-center justify-center gap-3 border-t border-white/10 p-3 text-xs text-white/80">
      <button type="button" onClick={() => setAutoplay(value => value === "off" ? "step" : value === "step" ? "drift" : "off")} aria-pressed={autoplay !== "off"} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Autoplay: {autoplay}</button>
      <button type="button" onClick={() => setShowNumbers(value => !value)} aria-pressed={showNumbers} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Numbers {showNumbers ? "on" : "off"}</button>
      <span className="text-white/50">Drag, scroll or use arrows to explore. Select an image to enlarge it.</span>
      {selected !== null && <span aria-live="polite" className="basis-full text-center text-white/45">Selected image {String(selected + 1).padStart(3, "0")}</span>}
    </div>
  </div>
}
