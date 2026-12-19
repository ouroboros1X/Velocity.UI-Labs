"use client"

import { AlbumRail, type AlbumRailHandle, type AlbumRailItem } from "@/components/spectrumui/album-rail"
import { useRef, useState } from "react"

const albums: AlbumRailItem[] = [
  { src: "/product/product1.jpg", alt: "Warm portrait album cover", title: "Soft Focus", subtitle: "Studio Sessions" },
  { src: "/product/product2.jpg", alt: "Graphic album cover", title: "After Hours", subtitle: "The Satellites" },
  { src: "/product/product3.jpg", alt: "Colorful album cover", title: "Color Study", subtitle: "Mira Lane" },
  { src: "/product/product4.jpg", alt: "Modern album cover", title: "Side A / Side B", subtitle: "Field Notes" },
  { src: "/product/product5.jpg", alt: "Abstract album cover", title: "Blue Distance", subtitle: "Noah Vale" },
  { src: "/product/product6.jpg", alt: "Editorial album cover", title: "Somewhere Soon", subtitle: "June & Co." },
]

export default function AlbumRailDemo() {
  const rail = useRef<AlbumRailHandle>(null)
  const [autoplay, setAutoplay] = useState(false)
  const [vinyl, setVinyl] = useState(true)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#101014] text-white">
    <AlbumRail ref={rail} items={albums} vinyl={vinyl} autoplay={autoplay} interval={3200} visible={2} fan={6} spread={92} backgroundColor="#101014" accentColor="#ff8d67" />
    <div className="flex flex-wrap items-center justify-center gap-3 border-t border-white/10 p-3 text-xs text-white/80">
      <button type="button" onClick={() => rail.current?.previous()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Previous</button>
      <button type="button" onClick={() => rail.current?.next()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Next</button>
      <button type="button" onClick={() => setVinyl(value => !value)} aria-pressed={vinyl} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Vinyl {vinyl ? "on" : "off"}</button>
      <button type="button" onClick={() => setAutoplay(value => !value)} aria-pressed={autoplay} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Autoplay {autoplay ? "on" : "off"}</button>
      <span className="text-white/50">Drag sleeves, use arrows, or scrub the ruler</span>
    </div>
  </div>
}
