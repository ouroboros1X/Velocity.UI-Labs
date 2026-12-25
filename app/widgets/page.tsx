import type { Metadata } from "next"
import { WidgetsShowcase } from "./showcase"

export const metadata: Metadata = {
  title: "Velocity Widgets",
  description: "Explore 70 clean-room interactive Bento UI widgets across 11 categories in Velocity UI.",
  alternates: { canonical: "/widgets" },
}

export default function WidgetsPage() {
  return <WidgetsShowcase />
}
