import { pageMetadata, siteUrl } from "@/lib/seo"
import { getDocument, searchable } from "../document"
import { DocPage } from "../view"

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const { title, description, variant } = getDocument(id)
  return pageMetadata(title, description, "/docs/" + id, searchable(variant))
}

export default async function Page({ params }: Props) {
  const { id } = await params
  const { doc, variant, title, description } = getDocument(id)
  const url = siteUrl + "/docs/" + id
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "TechArticle", headline: title, description, url, articleSection: doc.category },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Velocity UI", item: siteUrl + "/" },
        { "@type": "ListItem", position: 2, name: "Docs", item: siteUrl + "/docs/guide/introduction" },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ] },
    ],
  }
  return <>
    {searchable(variant) && <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
    <DocPage doc={doc} selected={id} />
  </>
}
