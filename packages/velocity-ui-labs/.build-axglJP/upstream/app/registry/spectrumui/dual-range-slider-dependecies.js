// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../../../lib/utils.js";
const DualRangeSlider = React.forwardRef(({ className, label, labelPosition = "top", ...props }, ref) => {
    const initialValue = Array.isArray(props.value)
        ? props.value
        : [props.min, props.max];
    return (_jsxs(SliderPrimitive.Root, { ref: ref, className: cn("relative flex w-full touch-none select-none items-center", className), ...props, children: [_jsx(SliderPrimitive.Track, { className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary", children: _jsx(SliderPrimitive.Range, { className: "absolute h-full bg-primary" }) }), initialValue.map((value, index) => (_jsx(React.Fragment, { children: _jsx(SliderPrimitive.Thumb, { className: "relative block h-4 w-4 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", children: label && (_jsx("span", { className: cn("absolute flex w-full justify-center", labelPosition === "top" && "-top-7", labelPosition === "bottom" && "top-4"), children: label(value) })) }) }, index)))] }));
});
DualRangeSlider.displayName = "DualRangeSlider";
export { DualRangeSlider };
