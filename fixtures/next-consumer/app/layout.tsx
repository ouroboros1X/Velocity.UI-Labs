import type { ReactNode } from "react"
import "./globals.css"

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className="velocity-ui-labs dark"><body>{children}</body></html>
}
