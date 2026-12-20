import { siteUrl, siteDescription } from "@/lib/seo"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "next-themes"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"

const title = "Velocity UI — React Components and Blocks"
const description = siteDescription
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Velocity UI" },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Velocity UI", title, description, url: "/" },
  twitter: { card: "summary", title, description },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable + " " + GeistMono.variable}>
      <body>
        <ThemeProvider
          storageKey="velocity-theme"
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
