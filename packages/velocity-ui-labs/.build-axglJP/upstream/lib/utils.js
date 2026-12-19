// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}
export function formatDate(date) {
    if (!date)
        return "N/A";
    const d = new Date(date);
    if (isNaN(d.getTime()))
        return "N/A";
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(d);
}
