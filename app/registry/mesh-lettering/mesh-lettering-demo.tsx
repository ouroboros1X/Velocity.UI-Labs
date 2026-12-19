"use client"

import { MeshLettering } from "@/components/spectrumui/mesh-lettering"

export default function MeshLetteringDemo() {
  return <div className="flex min-h-64 items-center justify-center px-6 py-10 text-center text-5xl font-extrabold tracking-tight sm:text-7xl">
    <MeshLettering text="Feels like air" colors={["#d16b37", "#fff0c5"]} weave={.45} interactive />
  </div>
}
