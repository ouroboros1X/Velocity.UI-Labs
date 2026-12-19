"use client"
import { ChromaGrid, type ChromaGridItem } from "@/components/spectrumui/chroma-grid"

function landscape(hue: number, peak: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="hsl(${hue},55%,72%)"/><circle cx="310" cy="65" r="28" fill="hsl(${hue + 40},85%,78%)"/><path d="M0 240 L110 ${peak} 220 196 310 115 400 213 V300 H0Z" fill="hsl(${hue + 15},40%,39%)"/><path d="M0 220 Q100 180 210 240 T400 205 V300 H0Z" fill="hsl(${hue + 35},45%,26%)"/></svg>`
  return "data:image/svg+xml," + encodeURIComponent(svg)
}
const items: ChromaGridItem[] = [
  { id: "coast", title: "Coastal range", image: landscape(195, 88), alt: "Blue coastal mountains" },
  { id: "dunes", title: "Desert ridge", image: landscape(25, 118), alt: "Warm orange desert hills" },
  { id: "forest", title: "Forest valley", image: landscape(115, 68), alt: "Green mountain valley" },
]
export default function ChromaGridDemo() { return <ChromaGrid items={items} /> }
