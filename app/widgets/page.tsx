import type { Metadata } from "next"
import { WidgetsShowcase } from "./showcase"

export const metadata: Metadata = {
  title: "Velocity Widgets",
  description: "Explore 210 clean-room interactive 2D and 3D Bento UI widgets across 34 categories in Velocity UI.",
  alternates: { canonical: "/widgets" },
}

export default function WidgetsPage() {
  return <WidgetsShowcase />
}
