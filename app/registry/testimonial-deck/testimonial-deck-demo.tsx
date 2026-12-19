"use client"

import { TestimonialDeck } from "@/components/spectrumui/testimonial-deck"

const testimonials = [
  { id: "1", initials: "AK", name: "Aria Kapoor", role: "Design Systems Lead", quote: "Replaced six mismatched UI packages with one cohesive registry." },
  { id: "2", initials: "MR", name: "Marcus Reed", role: "Staff Frontend Engineer", quote: "Every component compiles standalone without hidden provider wrappers." },
  { id: "3", initials: "SY", name: "Sora Yamamoto", role: "Product Architect", quote: "MCP discovery makes prototyping new views effortless." },
]

export default function TestimonialDeckDemo() {
  return <TestimonialDeck items={testimonials} />
}
