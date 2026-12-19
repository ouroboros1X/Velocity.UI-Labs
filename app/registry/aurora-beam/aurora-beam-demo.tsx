"use client"
import { AuroraBeam } from "@/components/spectrumui/aurora-beam"
export default function AuroraBeamDemo(){return <AuroraBeam height={320} colors={["#ff55b8","#8b5cf6","#45e3e8"]} sheets={6} amplitude={.16} rays={.65} grain={.12}><div className="max-w-sm px-6 text-center text-white"><p className="text-xs uppercase tracking-[.22em] text-white/60">Aurora Beam</p><h2 className="mt-3 text-3xl font-semibold">Light, in motion.</h2></div></AuroraBeam>}
