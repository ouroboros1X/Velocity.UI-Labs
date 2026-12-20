"use client"

import { TestimonialVideoWallBlock, type TestimonialVideoWallBlockVariant } from "@/components/velocity/library/blocks/pricing/testimonial-video-wall-block"

export function Demo({ variant = "Spotlight" }: { variant?: string }) {
  return <TestimonialVideoWallBlock variant={variant as TestimonialVideoWallBlockVariant} />
}

export default Demo
