// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Input } from "../../../ui/input.js";
import { cn } from "../../../../lib/utils.js";
import { EmptyAction, EmptyPanel, EmptyState, IconAddUser, IconSend, IconTickSquare, IconUsers, SPRING_SNAPPY, usePropState, } from "./empty-state-kit.js";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OWNER = { name: 'You', src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(111%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(111%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E" };
const CANDIDATES = [
    { id: 'dana', name: 'Dana Whitlock', detail: 'Same org', src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(259%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(259%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(259%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E" },
    { id: 'marco', name: 'Marco Bellini', detail: 'Same org', src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(47%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(47%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(47%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E" },
    { id: 'iris', name: 'Iris Adeyemi', detail: 'Shared a project', src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(185%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(185%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(185%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E" },
    { id: 'theo', name: 'Theo Lindqvist', detail: 'Shared a project', src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22hsl(333%2035%25%2085%25)%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2224%22%20r%3D%2212%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-16%2011-25%2024-25s24%209%2024%2025%22%20fill%3D%22hsl(333%2032%25%2042%25)%22%2F%3E%3C%2Fsvg%3E" },
];
/**
 * Half speed, deliberately.
 *
 * Five faces arriving on the usual entrance spring read as a flicker — you
 * register that something happened, not who. A softer spring over a longer
 * stagger lets each face land on its own, which is the only reason to show
 * faces instead of circles.
 */
const AVATAR_SPRING = { type: 'spring', stiffness: 150, damping: 22, mass: 1.1 };
const AVATAR_STAGGER = 0.11;
export function InviteEmpty({ panelTitle = 'Team', title = 'It is just you in here', description = 'Everything you build stays private until someone else can see it. Invite one of the people you already work with, or type any address.', owner = OWNER, candidates = CANDIDATES, inviteLink = 'spectrumhq.in/join/9K2-QT4', placeholder = 'teammate@company.com', sendLabel = 'Send invite', onInvite, variant = 'Invite', className, }) {
    const [email, setEmail] = React.useState('');
    const [invited, setInvited] = usePropState(variant === 'Sent' ? candidates.slice(0, 2).map((person) => person.id) : [], variant);
    const [typed, setTyped] = usePropState([], variant);
    const [error, setError] = React.useState(false);
    const [copied, setCopied] = React.useState(false);
    const inputId = React.useId();
    const reduced = useReducedMotion();
    const timer = React.useRef(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    const sent = invited.length + typed.length;
    function toggle(person) {
        setInvited((current) => current.includes(person.id)
            ? current.filter((id) => id !== person.id)
            : [...current, person.id]);
        if (!invited.includes(person.id))
            onInvite?.(person.name);
    }
    function submit(event) {
        event.preventDefault();
        const value = email.trim();
        if (!EMAIL.test(value)) {
            setError(true);
            return;
        }
        setError(false);
        setTyped((current) => (current.includes(value) ? current : [...current, value]));
        setEmail('');
        onInvite?.(value);
    }
    async function copyLink() {
        try {
            await navigator.clipboard.writeText(`https://${inviteLink}`);
        }
        catch {
            return;
        }
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1600);
    }
    return (_jsx(EmptyPanel, { title: panelTitle, meta: sent ? `${1 + sent} of 5 seats used` : '1 of 5 seats used', className: className, children: _jsx(EmptyState, { icon: _jsx(IconAddUser, {}), backdrop: "rays", tone: sent ? 'positive' : 'neutral', title: sent ? `${sent} invite${sent > 1 ? 's' : ''} on the way` : title, description: sent
                ? 'They land on this project as soon as they accept, not on an empty account.'
                : description, actions: variant === 'Link' ? (_jsxs(_Fragment, { children: [_jsx(EmptyAction, { icon: copied ? _jsx(IconTickSquare, {}) : _jsx(IconUsers, {}), onClick: copyLink, children: copied ? 'Link copied' : 'Copy invite link' }), _jsx(EmptyAction, { emphasis: "quiet", children: "Manage roles" })] })) : undefined, footnote: variant === 'Link' ? (_jsxs("span", { className: "font-mono text-[12.5px] text-neutral-600 dark:text-neutral-400", children: [inviteLink, " \u00B7 expires in 7 days"] })) : (_jsx(_Fragment, { children: "Invites expire after 7 days. Roles can be changed any time." })), children: _jsxs("div", { className: "flex w-full max-w-[430px] flex-col items-center gap-6", children: [_jsxs("ul", { className: "flex items-end gap-3", children: [_jsx(Seat, { index: 0, reduced: Boolean(reduced), src: owner.src, name: owner.name, caption: "You", state: "owner" }), candidates.map((person, index) => (_jsx(Seat, { index: index + 1, reduced: Boolean(reduced), src: person.src, name: person.name, caption: invited.includes(person.id) ? 'Invited' : person.name.split(' ')[0], hint: person.detail, state: invited.includes(person.id) ? 'invited' : 'candidate', onClick: () => toggle(person) }, person.id)))] }), variant !== 'Link' && (_jsxs("form", { onSubmit: submit, noValidate: true, className: "w-full", children: [_jsx("label", { htmlFor: inputId, className: "sr-only", children: "Teammate email address" }), _jsxs("div", { className: "flex flex-col gap-2 sm:flex-row", children: [_jsx(Input, { id: inputId, type: "email", inputMode: "email", autoComplete: "off", value: email, placeholder: placeholder, onChange: (event) => {
                                            setEmail(event.target.value);
                                            if (error)
                                                setError(false);
                                        }, "aria-invalid": error, className: cn('h-9 min-w-0 flex-1 rounded-xl border-black/[0.1] bg-white text-[14px] shadow-none placeholder:text-neutral-400', 'dark:border-white/[0.12] dark:bg-white/[0.04]', error && 'border-red-500/60 dark:border-red-500/60') }), _jsx(EmptyAction, { type: "submit", icon: _jsx(IconSend, {}), className: "shrink-0", children: sendLabel })] }), _jsxs("div", { className: "min-h-[18px] pt-1.5 text-left", children: [_jsx(AnimatePresence, { initial: false, children: error && (_jsx(motion.p, { initial: { opacity: 0, y: -4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: SPRING_SNAPPY, className: "text-[12.5px] text-red-600 dark:text-red-400", children: "Enter an address like name@example.com" }, "error")) }), _jsx(AnimatePresence, { initial: false, children: typed.map((address) => (_jsxs(motion.p, { initial: { opacity: 0, y: -4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: SPRING_SNAPPY, className: "truncate text-[12.5px] text-neutral-600 dark:text-neutral-400", children: ["Invited ", address] }, address))) })] })] }))] }) }) }));
}
function Seat({ index, reduced, src, name, caption, hint, state, onClick, }) {
    const interactive = state !== 'owner';
    const label = state === 'invited' ? `Cancel the invite to ${name}` : `Invite ${name}`;
    const photo = (_jsxs("span", { className: "relative block", children: [_jsx("img", { src: src, alt: "", className: cn('size-11 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/10', 'transition-[filter,opacity] duration-200 ease-out', state === 'candidate' &&
                    'opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0') }), _jsx(AnimatePresence, { initial: false, children: state === 'invited' && (_jsx(motion.span, { initial: { opacity: 0, scale: 0.25, filter: 'blur(4px)' }, animate: { opacity: 1, scale: 1, filter: 'blur(0px)' }, exit: { opacity: 0, scale: 0.25, filter: 'blur(4px)' }, transition: { type: 'spring', duration: 0.3, bounce: 0 }, className: "absolute -bottom-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full bg-emerald-500 text-white ring-2 ring-white [&_svg]:size-3 dark:ring-neutral-950", children: _jsx(IconTickSquare, {}) }, "tick")) })] }));
    return (_jsxs(motion.li, { initial: reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }, whileInView: { opacity: 1, y: 0, scale: 1 }, viewport: { once: true, amount: 0.6 }, transition: reduced ? { duration: 0.2 } : { ...AVATAR_SPRING, delay: index * AVATAR_STAGGER }, className: "flex w-[62px] flex-col items-center gap-1.5", children: [interactive ? (_jsx("button", { type: "button", onClick: onClick, "aria-label": label, "aria-pressed": state === 'invited', title: hint ? `${name} · ${hint}` : name, className: cn('group cursor-pointer rounded-full transition-transform duration-150 ease-out', 'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2', 'dark:focus-visible:ring-neutral-300 dark:focus-visible:ring-offset-neutral-950', 
                /* Tailwind v4 gates `hover:` behind (hover: hover) already, so a tap
                   never leaves a phone stuck in the lifted state. */
                'hover:-translate-y-0.5 active:scale-[0.96]'), children: photo })) : (photo), _jsx("span", { className: cn('w-full truncate text-center text-[12px] leading-[1.3] tracking-[-0.002em]', state === 'invited'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-neutral-600 dark:text-neutral-400'), children: caption })] }));
}
