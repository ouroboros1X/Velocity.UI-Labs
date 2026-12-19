// Adapted from shadcn/ui · registry/new-york-v4/examples/slider-demo.tsx · see licenses/shadcn.md
import { cn } from "@/lib/utils"

import { Slider } from "@/components/shadcn/slider"

type SliderProps = React.ComponentProps<typeof Slider>

export default function SliderDemo({ className, ...props }: SliderProps) {
  return (
    <Slider
      defaultValue={[50]}
      elastic
      max={100}
      step={1}
      className={cn("w-[60%]", className)}
      {...props}
    />
  )
}
