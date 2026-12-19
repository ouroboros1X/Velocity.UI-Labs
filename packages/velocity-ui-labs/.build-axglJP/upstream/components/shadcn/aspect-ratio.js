// Adapted from shadcn/ui, MIT. See licenses/shadcn.md.
// Adapted from shadcn/ui · registry/new-york-v4/ui/aspect-ratio.tsx · see licenses/shadcn.md
"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { AspectRatio as AspectRatioPrimitive } from "radix-ui";
function AspectRatio({ ...props }) {
    return _jsx(AspectRatioPrimitive.Root, { "data-slot": "aspect-ratio", ...props });
}
export { AspectRatio };
