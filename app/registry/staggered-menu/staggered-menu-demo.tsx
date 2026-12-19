"use client"
import { StaggeredMenu as StaggeredMenu } from "@/components/velocity/rb/staggered-menu"
export default function StaggeredMenuDemo() {
  return <div className="relative h-64 w-full overflow-hidden rounded-xl"><StaggeredMenu isFixed={false} items={[{ label: "Components", ariaLabel: "Components", link: "#components" }, { label: "Blocks", ariaLabel: "Blocks", link: "#blocks" }, { label: "Docs", ariaLabel: "Docs", link: "/docs/guide/introduction" }]} /></div>
}
