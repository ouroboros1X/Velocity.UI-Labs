// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { Input } from "../../../ui/input.js";
import { Button } from "../../../ui/button.js";
import { cn } from "../../../../lib/utils.js";
import { IconCheck, IconSparkle, FooterBar } from "./footer-kit.js";
const KEYFRAMES = `
@keyframes su-wait-in { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
@keyframes su-wait-sheen { 0% { transform: translateX(-120%) } 55%, 100% { transform: translateX(220%) } }
`;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function WaitlistFooter({ socials, brand, headline = 'Get in before we open the doors.', blurb = 'Invites go out in the order they were requested. No queue-jumping, no referral loops.', avatars = [], count = 2418, ctaLabel = 'Request an invite', onJoin, links, copyright, variant = 'Waitlist', className, }) {
    const [email, setEmail] = useState('');
    const [joined, setJoined] = useState(false);
    const [error, setError] = useState(false);
    const inputId = useId();
    const launched = variant === 'Launched';
    function submit(event) {
        event.preventDefault();
        if (!EMAIL.test(email.trim())) {
            setError(true);
            return;
        }
        setError(false);
        setJoined(true);
        onJoin?.(email.trim());
    }
    return (_jsxs("footer", { className: cn('relative w-full overflow-hidden border-t border-white/[0.07] bg-[#08080A] text-neutral-100', className), children: [_jsx("style", { dangerouslySetInnerHTML: { __html: KEYFRAMES } }), _jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-x-0 -top-24 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(255,255,255,0.09),transparent_70%)]" }), _jsxs("div", { className: "relative mx-auto w-full max-w-[720px] px-6 py-14 text-center", children: [_jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-neutral-400", children: [_jsx(IconSparkle, { className: "size-3" }), launched ? `${brand} is live` : `${brand} · private beta`] }), _jsx("h2", { className: "mt-4 text-balance text-[clamp(24px,3.6vw,36px)] font-semibold leading-[1.14] tracking-[-1px]", children: launched ? 'Doors are open. Come in.' : headline }), _jsx("p", { className: "mx-auto mt-3 max-w-[46ch] text-pretty text-[13.5px] leading-[1.65] text-neutral-400", children: blurb }), joined ? (_jsxs("div", { role: "status", className: "mx-auto mt-7 flex w-full max-w-[420px] animate-[su-wait-in_300ms_cubic-bezier(0.23,1,0.32,1)] items-center justify-center gap-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-3.5 motion-reduce:animate-none", children: [_jsx(IconCheck, { className: "size-4 shrink-0 text-emerald-400" }), _jsxs("span", { className: "text-[13.5px]", children: ["You are number", ' ', _jsx("span", { className: "font-mono tabular-nums text-neutral-100", children: (count + 1).toLocaleString('en-US') }), ' ', "in line."] })] })) : (_jsxs("form", { onSubmit: submit, noValidate: true, className: "mx-auto mt-7 w-full max-w-[420px]", children: [_jsx("label", { htmlFor: inputId, className: "sr-only", children: "Email address" }), _jsxs("div", { className: cn(
                                /* Stacked under 420px, same reason as the newsletter: an
                                   inline CTA this wide leaves no room to read your own
                                   address back. */
                                'flex flex-col gap-2 rounded-2xl border bg-white/[0.04] p-1.5 transition-[border-color,box-shadow] duration-200 min-[420px]:h-12 min-[420px]:flex-row min-[420px]:items-center min-[420px]:py-0 min-[420px]:pl-4 min-[420px]:pr-1.5', error
                                    ? 'border-red-500/50'
                                    : 'border-white/[0.1] focus-within:border-white/[0.28] focus-within:shadow-[0_0_0_4px_rgba(255,255,255,0.04)]'), children: [_jsx(Input, { id: inputId, type: "email", inputMode: "email", autoComplete: "email", placeholder: "you@company.com", value: email, "aria-invalid": error, onChange: (event) => {
                                            setEmail(event.target.value);
                                            if (error)
                                                setError(false);
                                        }, className: "h-9 min-w-0 flex-1 border-0 bg-transparent px-2.5 text-[14px] text-neutral-100 shadow-none ring-offset-0 placeholder:text-neutral-400 focus-visible:ring-0 focus-visible:ring-offset-0 min-[420px]:h-auto min-[420px]:px-0" }), _jsxs(Button, { type: "submit", className: "relative h-9 shrink-0 overflow-hidden rounded-xl bg-neutral-100 px-4 text-center text-[13px] text-neutral-900 transition-transform duration-150 ease-out hover:bg-white active:scale-[0.96]", children: [_jsx("span", { "aria-hidden": true, className: "absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg] animate-[su-wait-sheen_3.4s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent motion-reduce:animate-none" }), _jsx("span", { className: "relative", children: ctaLabel })] })] }), _jsx("p", { "aria-live": "polite", className: cn('mt-2 text-[12px]', error ? 'text-red-400' : 'text-neutral-400'), children: error
                                    ? 'That does not look like an email address.'
                                    : 'One email when your invite is ready.' })] })), avatars.length > 0 && (_jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [_jsx("span", { "aria-hidden": true, className: "flex -space-x-1", children: avatars.map((avatar, index) => (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                _jsx("img", { src: avatar.src, alt: "", loading: "lazy", width: 32, height: 32, className: "size-8 rounded-full object-cover ring-2 ring-[#08080A] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 motion-reduce:transition-none", style: { zIndex: avatars.length - index } }, avatar.initials))) }), _jsxs("span", { className: "font-mono text-[11.5px] tabular-nums text-neutral-400", children: [(joined ? count + 1 : count).toLocaleString('en-US'), " waiting"] })] })), _jsx(FooterBar, { brand: brand, copyright: copyright, links: links, socials: socials, tone: "dark", className: "mt-10" })] })] }));
}
export default WaitlistFooter;
