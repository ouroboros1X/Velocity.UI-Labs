"use client"

import { CodeMorph } from "@/components/spectrumui/code-morph"

const steps = [
  {
    id: "install",
    label: "1. Import",
    code: `import { Globe3D } from "velocity-ui-labs/globe-3d"\n\nexport function Hero() {\n  return <Globe3D size={300} />\n}`,
  },
  {
    id: "markers",
    label: "2. Add Markers",
    code: `import { Globe3D } from "velocity-ui-labs/globe-3d"\n\nexport function Hero() {\n  return (\n    <Globe3D\n      size={320}\n      dotColor="#38bdf8"\n      markers={[{ id: "sf", label: "SF", lat: 37.77, lng: -122.41 }]}\n    />\n  )\n}`,
  },
  {
    id: "arcs",
    label: "3. Geodesic Arcs",
    code: `import { Globe3D } from "velocity-ui-labs/globe-3d"\n\nexport function Hero() {\n  return (\n    <Globe3D\n      size={320}\n      dotColor="#38bdf8"\n      arcs={[{ from: [37.77, -122.41], to: [51.5, -0.12] }]}\n      speed={0.45}\n    />\n  )\n}`,
  },
]

export default function CodeMorphDemo() {
  return <CodeMorph steps={steps} className="mx-auto w-full max-w-xl" />
}
