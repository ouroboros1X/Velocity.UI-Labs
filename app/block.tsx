import { blocks } from "./block-imports"

export default function Block({ slug, variant }: { slug: string; variant: string }) {
  const Demo = blocks[slug]
  return <Demo variant={variant} />
}
