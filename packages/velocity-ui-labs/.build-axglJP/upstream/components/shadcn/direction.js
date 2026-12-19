// Adapted from shadcn/ui, MIT. See licenses/shadcn.md.
// Adapted from shadcn/ui · registry/new-york-v4/ui/direction.tsx · see licenses/shadcn.md
"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Direction } from "radix-ui";
function DirectionProvider({ dir, direction, children, }) {
    return (_jsx(Direction.DirectionProvider, { dir: direction ?? dir, children: children }));
}
const useDirection = Direction.useDirection;
export { DirectionProvider, useDirection };
