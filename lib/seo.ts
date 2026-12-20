import type { Metadata } from "next"

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://velocity-ui-labs.vercel.app").replace(/\/$/, "")
export const siteDescription = "Explore Velocity UI’s interactive React components, UI blocks, source code and installation guides."

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  const url = siteUrl + path
  return {
    title, description,
    alternates: { canonical: url },
    robots: { index, follow: true },
    openGraph: { type: "website", title: title + " | Velocity UI", description, url, siteName: "Velocity UI" },
    twitter: { card: "summary", title: title + " | Velocity UI", description },
  }
}
