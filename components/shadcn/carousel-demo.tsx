// Adapted from shadcn/ui · registry/new-york-v4/examples/carousel-demo.tsx · see licenses/shadcn.md
"use client"

import * as React from "react"

import { Card, CardContent } from "@/components/shadcn/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/shadcn/carousel"

export default function CarouselDemo() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [playing, setPlaying] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [hovered, setHovered] = React.useState(false)

  React.useEffect(() => {
    if (!api || !playing || focused || hovered) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const interval = window.setInterval(() => {
      if (!document.hidden && !preference.matches) api.scrollNext()
    }, 3000)
    return () => window.clearInterval(interval)
  }, [api, playing, focused, hovered])

  return (
    <div className="w-full max-w-xs">
      <button type="button" aria-pressed={playing} onClick={() => setPlaying(value => !value)} className="mb-3 rounded-md border px-3 py-1 text-sm focus-visible:outline-2">
        {playing ? "Pause autoplay" : "Start autoplay"}
      </button>
      <Carousel
        className="w-full max-w-xs"
        opts={{ loop: true }}
        setApi={setApi}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
      >
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <span className="text-4xl font-semibold">{index + 1}</span>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
