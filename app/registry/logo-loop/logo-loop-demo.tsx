"use client"
import { LogoLoop as LogoLoop } from "@/components/velocity/rb/logo-loop"
export default function LogoLoopDemo() {
  return <LogoLoop logos={[{ node: <span>Velocity</span>, title: "Velocity" }, { node: <span>React 19</span>, title: "React 19" }, { node: <span>TypeScript</span>, title: "TypeScript" }]} />
}
