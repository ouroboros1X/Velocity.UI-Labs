// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "../../../ui/button.js";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../ui/tooltip.js";
import { cn } from "../../../../lib/utils.js";
import { IconArrowUpRight, IconShield, FooterBar } from "./footer-kit.js";
/**
 * Six customer marks. Invented, not real companies — a logo row that ships with
 * somebody else's trademarks in it is wrong in every install. Straight lines,
 * rectangles and circles on a 24px grid, so the set stays crisp at 20px.
 */
function MarkNorthwind(props) {
    return (_jsx("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...props, children: _jsx("path", { d: "M12 2 22 21.5 12 16.6 2 21.5 12 2Z" }) }));
}
function MarkCobalt(props) {
    return (_jsx("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...props, children: _jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 2 22 12 12 22 2 12 12 2Zm0 5.3L7.3 12l4.7 4.7 4.7-4.7L12 7.3Z" }) }));
}
function MarkMeridian(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...props, children: [_jsx("circle", { cx: "12", cy: "12", r: "9", fill: "none", stroke: "currentColor", strokeWidth: "2.2" }), _jsx("path", { d: "M3.4 9h17.2M3.4 15h17.2", fill: "none", stroke: "currentColor", strokeWidth: "2.2" })] }));
}
function MarkTessellate(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...props, children: [_jsx("path", { d: "M3 3h8.4v8.4H3V3Z" }), _jsx("path", { d: "M12.6 3H21v8.4h-8.4V3Z", opacity: "0.45" }), _jsx("path", { d: "M3 12.6h8.4V21H3v-8.4Z", opacity: "0.45" }), _jsx("path", { d: "M12.6 12.6H21V21h-8.4v-8.4Z" })] }));
}
function MarkLinework(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...props, children: [_jsx("rect", { x: "3", y: "9", width: "4", height: "12", rx: "2", opacity: "0.45" }), _jsx("rect", { x: "10", y: "3.5", width: "4", height: "17.5", rx: "2" }), _jsx("rect", { x: "17", y: "12.5", width: "4", height: "8.5", rx: "2", opacity: "0.45" })] }));
}
function MarkHollowCreek(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", ...props, children: [_jsx("circle", { cx: "12", cy: "12", r: "8", fill: "none", stroke: "currentColor", strokeWidth: "2.5" }), _jsx("circle", { cx: "12", cy: "12", r: "2.5" })] }));
}
/* One word each. Two-word names truncate to an ellipsis in the two-column
   mobile grid, and a logo row of half-names reads as broken rather than tight. */
/**
 * Certification marks, drawn rather than imported as images.
 *
 * The badges were five identical green dots, which told a procurement reader
 * nothing — the whole point of a compliance row is that the marks are
 * recognisable before you read the label. These are silhouettes in each
 * standard's own colours: the EU ring of twelve stars for GDPR, an audit seal
 * for SOC 2, a certification rosette for ISO, a shield and cross for HIPAA, a
 * locked card for PCI. Trademarks belong to their respective bodies; swap in
 * the official artwork you are licensed to display before shipping.
 */
function MarkSoc2(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", ...props, children: [_jsx("circle", { cx: "12", cy: "12", r: "10", fill: "#1F4E79" }), _jsx("circle", { cx: "12", cy: "12", r: "7", fill: "none", stroke: "#fff", strokeOpacity: "0.55", strokeWidth: "1.1" }), _jsx("path", { d: "m8.6 12.2 2.4 2.4 4.4-5", fill: "none", stroke: "#fff", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round" })] }));
}
function MarkIso(props) {
    /* A certification rosette: twelve points around a disc. */
    const points = Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return `${(12 + Math.cos(a) * 10).toFixed(2)},${(12 + Math.sin(a) * 10).toFixed(2)}`;
    }).join(' ');
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", ...props, children: [_jsx("polygon", { points: points, fill: "#4338CA" }), _jsx("circle", { cx: "12", cy: "12", r: "7.2", fill: "#fff", fillOpacity: "0.18" }), _jsx("path", { d: "M7 12h10", stroke: "#fff", strokeWidth: "1.9", strokeLinecap: "round" }), _jsx("path", { d: "M9 9h6M9 15h6", stroke: "#fff", strokeOpacity: "0.6", strokeWidth: "1.4", strokeLinecap: "round" })] }));
}
function MarkGdpr(props) {
    /* The EU ring: twelve gold stars on reflex blue. Reading it as stars at 22px
       needs discs, not five-point stars — the ring is what carries recognition. */
    const stars = Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        return { x: 12 + Math.cos(a) * 7.2, y: 12 + Math.sin(a) * 7.2 };
    });
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", ...props, children: [_jsx("circle", { cx: "12", cy: "12", r: "10", fill: "#003399" }), stars.map((star, i) => (_jsx("circle", { cx: star.x.toFixed(2), cy: star.y.toFixed(2), r: "1.15", fill: "#FFCC00" }, i)))] }));
}
function MarkHipaa(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", ...props, children: [_jsx("path", { d: "M12 2.4 20 5.4v5.9c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5V5.4l8-3Z", fill: "#0F766E" }), _jsx("path", { d: "M12 8v8M8 12h8", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round" })] }));
}
function MarkPci(props) {
    return (_jsxs("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", ...props, children: [_jsx("rect", { x: "2", y: "5", width: "20", height: "14", rx: "3", fill: "#B01116" }), _jsx("path", { d: "M2 9.5h20", stroke: "#fff", strokeOpacity: "0.55", strokeWidth: "1.6" }), _jsx("path", { d: "M10.6 14.4v-1.2a1.4 1.4 0 0 1 2.8 0v1.2", stroke: "#fff", strokeWidth: "1.3", strokeLinecap: "round" }), _jsx("rect", { x: "9.6", y: "14.2", width: "4.8", height: "3.6", rx: "1", fill: "#fff" })] }));
}
/** Keyed on the badge id the fixture uses; anything unknown falls back to the shield. */
const BADGE_MARKS = {
    soc2: MarkSoc2,
    iso27001: MarkIso,
    gdpr: MarkGdpr,
    hipaa: MarkHipaa,
    pci: MarkPci,
};
const DEFAULT_CUSTOMERS = [
    { name: 'Northwind', mark: MarkNorthwind },
    { name: 'Cobalt', mark: MarkCobalt },
    { name: 'Meridian', mark: MarkMeridian },
    { name: 'Tessellate', mark: MarkTessellate },
    { name: 'Linework', mark: MarkLinework },
    { name: 'Hollow', mark: MarkHollowCreek },
];
const KEYFRAMES = `
@keyframes su-trust-in { from { opacity: 0; transform: translateY(3px) } to { opacity: 1; transform: none } }
`;
export function TrustCenterFooter({ socials, brand, headline = 'Audited, documented, and available for review.', badges, customers = DEFAULT_CUSTOMERS, customersLabel = 'Deployed inside', groups = [], requestLabel = 'Request full report', onRequestReport, links, copyright, variant = 'Badges', className, }) {
    const detailed = variant === 'Detailed';
    return (_jsxs("footer", { className: cn('w-full border-t border-black/[0.08] bg-white text-neutral-900 dark:border-white/[0.09] dark:bg-[#0A0A0B] dark:text-neutral-100', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("div", { className: "mx-auto w-full max-w-[1180px] px-6 py-12", children: [_jsxs("div", { className: "flex flex-col gap-6 md:flex-row md:items-start md:justify-between", children: [_jsxs("div", { className: "max-w-[38ch]", children: [_jsxs("span", { className: "inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:text-neutral-400", children: [_jsx(IconShield, { className: "size-3.5" }), "Trust center"] }), _jsx("h2", { className: "mt-2.5 text-balance text-[19px] font-semibold leading-[1.25] tracking-[-0.35px]", children: headline })] }), _jsxs(Button, { type: "button", onClick: onRequestReport, className: "group h-9 shrink-0 cursor-pointer gap-1.5 rounded-full px-4 text-[13px] transition-transform duration-150 ease-out active:scale-[0.96]", children: [requestLabel, _jsx(IconArrowUpRight, { className: "size-3.5 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" })] })] }), _jsx(TooltipProvider, { delayDuration: 120, skipDelayDuration: 300, children: _jsx("ul", { className: cn('mt-8 grid gap-2.5', detailed ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-3 lg:grid-cols-5'), children: badges.map((badge) => {
                                const Glyph = BADGE_MARKS[badge.id] ?? IconShield;
                                const card = (_jsxs("a", { href: badge.href, className: cn('flex h-full cursor-pointer flex-col rounded-xl border px-3.5 py-3 transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 motion-reduce:transition-none', 'border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-black/[0.14] hover:shadow-[0_2px_10px_rgba(0,0,0,0.06)]', 'dark:border-white/[0.09] dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/[0.18]'), children: [_jsxs("span", { className: "flex items-center gap-2.5", children: [_jsx(Glyph, { className: "size-[22px] shrink-0" }), _jsx("span", { className: "text-[13px] font-medium tracking-[-0.1px]", children: badge.label })] }), detailed && (_jsxs("span", { className: "mt-1.5", children: [_jsx("span", { className: "block text-pretty text-[11.5px] leading-[1.5] text-neutral-500 dark:text-neutral-400", children: badge.scope }), _jsx("span", { className: "mt-1 block font-mono text-[10px] tabular-nums text-neutral-500 dark:text-neutral-400", children: badge.issued })] }))] }));
                                return (_jsx("li", { children: detailed ? (card) : (
                                    /* The scope and date float in a tooltip rather than expanding
                                     the card. Expanding grew the row by 60px on hover, so the
                                     grid reflowed and every badge you were about to reach for
                                     jumped out from under the pointer. A tooltip is the same
                                     information with no layout involved. */
                                    _jsxs(Tooltip, { children: [_jsx(TooltipTrigger, { asChild: true, children: card }), _jsxs(TooltipContent, { side: "bottom", sideOffset: 8, className: "max-w-[260px]", children: [_jsx("p", { className: "text-pretty text-[12px] leading-[1.5]", children: badge.scope }), _jsx("p", { className: "mt-1 font-mono text-[10.5px] tabular-nums opacity-70", children: badge.issued })] })] })) }, badge.id));
                            }) }) }), !detailed && (_jsx("p", { className: "mt-3 text-[11.5px] text-neutral-500 dark:text-neutral-400", children: "Hover or focus a certification for its scope and report date." })), customers.length > 0 && (_jsxs("div", { className: "mt-10 border-t border-black/[0.07] pt-7 dark:border-white/[0.08]", children: [_jsx("p", { className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:text-neutral-400", children: customersLabel }), _jsx("ul", { className: "mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6", children: customers.map((customer) => {
                                    const Glyph = customer.mark;
                                    return (_jsxs("li", { className: "flex min-w-0 items-center gap-2.5 text-neutral-400 transition-colors duration-150 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100", children: [_jsx(Glyph, { className: "size-[22px] shrink-0" }), _jsx("span", { className: "truncate text-[13px] font-semibold tracking-[-0.3px] sm:text-[14.5px] sm:tracking-[-0.35px]", children: customer.name })] }, customer.name));
                                }) })] })), groups.length > 0 && (_jsx("nav", { "aria-label": "Footer", className: "mt-10 grid gap-8 border-t border-black/[0.07] pt-8 dark:border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4", children: groups.map((group) => (_jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:text-neutral-400", children: group.title }), _jsx("ul", { className: "mt-4 space-y-2.5", children: group.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-[13.5px] text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-400 dark:hover:text-neutral-50", children: link.label }) }, link.label))) })] }, group.title))) })), _jsx(FooterBar, { brand: brand, copyright: copyright, links: links, socials: socials, className: "mt-10" })] })] }));
}
export default TrustCenterFooter;
