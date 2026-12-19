"use client"

import { BendGallery, type BendGalleryImage } from "@/components/spectrumui/bend-gallery"
import { useState } from "react"

const images: BendGalleryImage[] = [
  { src: "/product/product1.jpg", alt: "Portrait in warm light" },
  { src: "/product/product2.jpg", alt: "Graphic composition" },
  { src: "/product/product3.jpg", alt: "Colorful abstract image" },
  { src: "/product/product4.jpg", alt: "Editorial photograph" },
  { src: "/product/product5.jpg", alt: "Blue-toned artwork" },
  { src: "/product/product6.jpg", alt: "Fashion portrait" },
]

export default function BendGalleryDemo() {
  const [autoScroll, setAutoScroll] = useState(0)
  const [grayscale, setGrayscale] = useState(.18)
  const [layout, setLayout] = useState<"vertical" | "depth" | "glass">("vertical")
  return <div className="grid w-full min-w-0 gap-3 rounded-2xl border border-white/10 bg-[#101014] p-3 text-white sm:grid-cols-[minmax(0,1fr)_170px]">
    <BendGallery orientation={layout === "vertical" ? "vertical" : "horizontal"} edgeGlass={layout === "glass"} images={images} itemWidth={250} aspectRatio={1.05} bendAngle={layout === "glass" ? 28 : 68} depth={layout === "glass" ? 100 : 280} fade={.62} autoScroll={autoScroll} grayscale={grayscale} backgroundColor="#101014" fadeColor="#101014" ariaLabel="Photo study gallery" />
    <div className="flex flex-row flex-wrap items-center gap-4 px-2 text-xs text-white/80 sm:flex-col sm:items-stretch sm:pt-4">
      <label className="grid gap-2">Layout
        <select value={layout} onChange={event => setLayout(event.target.value as typeof layout)} className="rounded-md border border-white/20 bg-neutral-900 px-2 py-1 text-white">
          <option value="vertical">Vertical column</option>
          <option value="depth">Depth rail</option>
          <option value="glass">Glass edges</option>
        </select>
      </label>
      <label className="grid gap-2">Image tone <input aria-label="Image tone" type="range" min="0" max="1" step=".05" value={grayscale} onChange={event => setGrayscale(Number(event.target.value))} /></label>
      <button type="button" onClick={() => setAutoScroll(value => value ? 0 : 32)} aria-pressed={autoScroll > 0} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Auto scroll {autoScroll ? "on" : "off"}</button>
      <span className="text-white/65">{layout === "vertical" ? "Scroll or drag through the image column" : "Swipe, drag, or use the arrow keys"}</span>
    </div>
  </div>
}
