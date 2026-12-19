// Adapted from shadcn/ui · registry/new-york-v4/ui/slider.tsx · see licenses/shadcn.md
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Slider as SliderPrimitive } from "radix-ui"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  elastic = false,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & { elastic?: boolean }) {
  const [stretch, setStretch] = React.useState(0)
  const elasticHorizontal = elastic && props.orientation !== "vertical" && !props.disabled
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
      onPointerMove={event => {
        onPointerMove?.(event)
        if (event.defaultPrevented || !elasticHorizontal || !(event.target as Element).hasPointerCapture(event.pointerId)) return
        const { left, right } = event.currentTarget.getBoundingClientRect()
        const outside = event.clientX < left ? event.clientX - left : Math.max(0, event.clientX - right)
        setStretch(Math.sign(outside) * Math.min(24, Math.sqrt(Math.abs(outside)) * 2))
      }}
      onPointerUp={event => { onPointerUp?.(event); setStretch(0) }}
      onPointerCancel={event => { onPointerCancel?.(event); setStretch(0) }}
      onLostPointerCapture={event => { onLostPointerCapture?.(event); setStretch(0) }}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
          elasticHorizontal && "transition-[transform,height] duration-300 ease-out data-[orientation=horizontal]:hover:h-2.5 motion-reduce:transition-none motion-reduce:[transform:none!important]"
        )}
        style={elasticHorizontal ? {
          transform: `scaleX(${1 + Math.abs(stretch) / 160})`,
          transformOrigin: stretch < 0 ? "right center" : "left center",
          transitionDuration: stretch ? "60ms" : undefined,
        } : undefined}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          )}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
