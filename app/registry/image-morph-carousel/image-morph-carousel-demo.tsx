import { ImageMorphCarousel } from "@/components/spectrumui/image-morph-carousel"

const slides = [1, 2, 3].map(index => ({
  src: `/product/product${index}.jpg`,
  alt: `Studio collection, edition ${index}`,
  caption: `Edition ${index}`,
}))

export default function ImageMorphCarouselDemo() {
  return <ImageMorphCarousel slides={slides} className="mx-auto w-full max-w-lg" />
}
