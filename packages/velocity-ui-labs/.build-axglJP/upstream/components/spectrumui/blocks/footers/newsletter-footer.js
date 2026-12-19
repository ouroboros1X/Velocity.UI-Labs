// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/avatar.js";
import { Button } from "../../../ui/button.js";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from "../../../ui/form.js";
import { Input } from "../../../ui/input.js";
import { cn } from "../../../../lib/utils.js";
import { IconArrowRight, IconCheck, FooterBar } from "./footer-kit.js";
const KEYFRAMES = `
@keyframes su-news-success { from { opacity: 0; transform: scale(0.96) } to { opacity: 1; transform: none } }
@keyframes su-news-shake { 0%, 100% { transform: translateX(0) } 20% { transform: translateX(-4px) } 40% { transform: translateX(4px) } 60% { transform: translateX(-2px) } 80% { transform: translateX(2px) } }
`;
/**
 * react-hook-form + zod through the shadcn `Form`, rather than a `useState`
 * string and a regex.
 *
 * It is the same three fields of markup either way, but the resolver owns
 * validation, `FormMessage` owns the error text and its `aria-describedby`
 * wiring, and the field stops being invalid the moment it becomes valid
 * instead of on the next keystroke.
 */
const subscribeSchema = z.object({
    email: z
        .string()
        .min(1, 'Enter your email address.')
        .email('That does not look like an email address.'),
});
const DEFAULT_PERKS = [
    'New blocks the week they ship',
    'Breaking changes before you hit them',
    "The occasional teardown of somebody else's UI",
];
export function NewsletterFooter({ links, brand, headline = 'One short email when something worth reading ships.', blurb = 'Product notes, teardown posts, and the occasional postmortem. No drip sequence.', cadence = 'Roughly monthly · 2,400 readers', perks = DEFAULT_PERKS, readers = [], groups = [], socials, onSubscribe, copyright, variant = 'Panel', className, }) {
    const [done, setDone] = useState(null);
    const form = useForm({
        resolver: zodResolver(subscribeSchema),
        defaultValues: { email: '' },
        mode: 'onSubmit',
        reValidateMode: 'onChange',
    });
    const invalid = Boolean(form.formState.errors.email);
    function submit(values) {
        setDone(values.email.trim());
        onSubscribe?.(values.email.trim());
    }
    const panel = variant === 'Panel';
    return (_jsxs("footer", { className: cn('w-full border-t border-black/[0.08] bg-white text-neutral-900 dark:border-white/[0.09] dark:bg-[#0A0A0B] dark:text-neutral-100', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsxs("div", { className: "mx-auto w-full max-w-[1180px] px-6 py-12", children: [_jsx("div", { className: cn(panel &&
                            'overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#FAFAFA] p-6 dark:border-white/[0.09] dark:bg-white/[0.025] sm:p-9'), children: _jsxs("div", { className: "grid gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-14", children: [_jsxs("div", { className: "min-w-0", children: [_jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-500 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-neutral-400", children: [_jsx("span", { "aria-hidden": true, className: "size-1.5 rounded-full bg-emerald-500" }), cadence] }), _jsx("h2", { className: "mt-4 max-w-[20ch] text-balance text-[clamp(24px,3vw,32px)] font-semibold leading-[1.12] tracking-[-1px]", children: headline }), _jsx("p", { className: "mt-3 max-w-[46ch] text-pretty text-[14px] leading-[1.65] text-neutral-500 dark:text-neutral-400", children: blurb }), perks.length > 0 && (_jsx("ul", { className: "mt-6 space-y-2.5", children: perks.map((perk) => (_jsxs("li", { className: "flex items-start gap-2.5 text-[13.5px] leading-[1.5]", children: [_jsx(IconCheck, { className: "mt-[3px] size-4 shrink-0 text-emerald-600 dark:text-emerald-400" }), _jsx("span", { className: "text-neutral-700 dark:text-neutral-300", children: perk })] }, perk))) }))] }), _jsx("div", { className: "min-w-0 lg:w-full lg:max-w-[400px] lg:justify-self-end", children: done ? (_jsxs("div", { role: "status", className: "flex animate-[su-news-success_280ms_cubic-bezier(0.23,1,0.32,1)] items-center gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-3.5 motion-reduce:animate-none", children: [_jsx("span", { className: "grid size-7 shrink-0 place-items-center rounded-full bg-emerald-500/15", children: _jsx(IconCheck, { className: "size-3.5 text-emerald-600 dark:text-emerald-400" }) }), _jsxs("span", { className: "min-w-0", children: [_jsx("span", { className: "block text-[13.5px] font-medium", children: "Check your inbox" }), _jsxs("span", { className: "block truncate text-[12px] text-neutral-500 dark:text-neutral-400", children: ["Confirmation sent to ", done] })] })] })) : (_jsx(Form, { ...form, children: _jsxs("form", { onSubmit: form.handleSubmit(submit), noValidate: true, children: [_jsx(FormField, { control: form.control, name: "email", render: ({ field }) => (_jsxs(FormItem, { children: [_jsx(FormLabel, { className: "sr-only", children: "Email address" }), _jsxs("div", { className: cn(
                                                                /* Stacked under 420px: an inline submit leaves about
                                                                   120px for the field on a phone, which is not enough
                                                                   to see the address you just typed. */
                                                                'flex flex-col gap-2 rounded-xl border bg-white p-1.5 transition-[border-color,box-shadow] duration-200 min-[420px]:h-[52px] min-[420px]:flex-row min-[420px]:items-center min-[420px]:py-0 min-[420px]:pl-4 min-[420px]:pr-1.5 dark:bg-white/[0.04]', invalid
                                                                    ? 'animate-[su-news-shake_320ms_ease-out] border-red-500/45 motion-reduce:animate-none'
                                                                    : 'border-black/[0.1] focus-within:border-black/[0.3] focus-within:shadow-[0_0_0_4px_rgba(0,0,0,0.05)] dark:border-white/[0.1] dark:focus-within:border-white/[0.32] dark:focus-within:shadow-[0_0_0_4px_rgba(255,255,255,0.05)]'), children: [_jsx(FormControl, { children: _jsx(Input, { type: "email", inputMode: "email", autoComplete: "email", placeholder: "you@company.com", ...field, className: "h-10 min-w-0 flex-1 border-0 bg-transparent px-2.5 text-[14px] shadow-none ring-offset-0 placeholder:text-neutral-400 focus-visible:ring-0 focus-visible:ring-offset-0 min-[420px]:h-auto min-[420px]:px-0 dark:placeholder:text-neutral-600" }) }), _jsxs(Button, { type: "submit", className: "group h-10 shrink-0 gap-1.5 rounded-[9px] px-4 text-[13.5px] transition-transform duration-150 ease-out active:scale-[0.96]", children: ["Subscribe", _jsx(IconArrowRight, { className: "size-3.5 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 motion-reduce:transition-none" })] })] }), invalid ? (_jsx(FormMessage, { className: "mt-2 text-[12px]" })) : (_jsx("p", { className: "mt-2 text-[12px] text-neutral-500 dark:text-neutral-400", children: "Unsubscribe in one click. We never sell the list." }))] })) }), readers.length > 0 && (_jsxs("div", { className: "mt-5 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-start", children: [_jsx("span", { "aria-hidden": true, className: "flex shrink-0 -space-x-2", children: readers.map((reader, index) => (_jsxs(Avatar, { className: "size-7 outline outline-1 -outline-offset-1 outline-black/10 ring-2 ring-[#FAFAFA] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 motion-reduce:transition-none dark:outline-white/10 dark:ring-[#0B0B0C]", style: { zIndex: readers.length - index }, children: [_jsx(AvatarImage, { src: reader.src, alt: "", loading: "lazy" }), _jsx(AvatarFallback, { className: "text-[10px]", children: reader.initials })] }, reader.initials))) }), _jsx("span", { className: "text-[12.5px] text-neutral-500 dark:text-neutral-400", children: "Read by design engineers at large teams and two-person studios." })] }))] }) })) })] }) }), groups.length > 0 && (_jsx("nav", { "aria-label": "Footer", className: "mt-10 grid gap-8 sm:grid-cols-3 lg:grid-cols-4", children: groups.map((group) => (_jsxs("div", { children: [_jsx("p", { className: "text-[13px] font-medium text-neutral-900 dark:text-neutral-50", children: group.title }), _jsx("ul", { className: "mt-4 space-y-2.5", children: group.links.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "text-[13.5px] text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-400 dark:hover:text-neutral-50", children: link.label }) }, link.label))) })] }, group.title))) })), _jsx(FooterBar, { brand: brand, copyright: copyright, links: links, socials: socials, className: "mt-10" })] })] }));
}
export default NewsletterFooter;
