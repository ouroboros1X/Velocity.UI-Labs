import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
interface DualRangeSliderProps extends React.ComponentProps<typeof SliderPrimitive.Root> {
    labelPosition?: "top" | "bottom";
    label?: (value: number | undefined) => React.ReactNode;
}
declare const DualRangeSlider: React.ForwardRefExoticComponent<Omit<DualRangeSliderProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;
export { DualRangeSlider };
