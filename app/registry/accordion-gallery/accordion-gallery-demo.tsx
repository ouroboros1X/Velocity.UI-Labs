import { AccordionGallery } from "@/components/spectrumui/accordion-gallery"

const items = [
  { id: "one", image: "/product/product1.jpg", title: "Edition One", description: "The first selection from the studio collection." },
  { id: "two", image: "/product/product2.jpg", title: "Edition Two", description: "A closer look at the second selection." },
  { id: "three", image: "/product/product3.jpg", title: "Edition Three", description: "The final selection in the series." },
]

export default function AccordionGalleryDemo() {
  return <AccordionGallery aria-label="Studio collection" items={items} className="w-full" />
}
