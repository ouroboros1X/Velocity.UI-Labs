"use client"

import { StippleType } from "@/components/spectrumui/stipple-type"

export default function StippleTypeDemo() {
  return <div className="overflow-hidden rounded-lg bg-zinc-950"><StippleType text="Made by hand" baseColor="#18181b" colors={["#71717a", "#e4e4e7"]} fontSize={92} /></div>
}
