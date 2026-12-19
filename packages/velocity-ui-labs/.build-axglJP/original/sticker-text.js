"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
const DEFAULT_STICKERS = ["🌈", "🚀", "✨", "🪩", "🧡"];
const stickerSrc = (item) => typeof item === 'string' && (item.startsWith('/') || /^https?:|^data:image/.test(item)) ? item : typeof item === 'object' ? item.src : null;
const stickerAlt = (item) => typeof item === 'string' ? item : typeof item === 'object' ? (item.alt || 'Sticker') : 'Sticker';
/** Place image or emoji stickers on a phrase and let them peel away with paper-like motion. */
export function StickerText({ text = "AI Agents", stickers = DEFAULT_STICKERS, target = "last", stickerSize = 1.2, handScale = .92, maxStickers = 10, peelDelay = 2600, peelInterval = 90, gravity = 430, wind = 95, curl = 1, theme = "auto", as = "span", fontSize = "clamp(2rem, 8vw, 5.25rem)", fontWeight = 600, letterSpacing = "-.042em", lineHeight = 1.06, align = "center", color = "inherit", className, style, onPointerMove, onPointerLeave, onClick, onKeyDown, ...props }) {
    const root = React.useRef(null), word = React.useRef(null), preview = React.useRef(null), placedNodes = React.useRef(new Map()), nextId = React.useRef(0), nextSticker = React.useRef(0);
    const [placed, setPlaced] = React.useState([]);
    const pack = stickers.length ? stickers : [];
    const place = (clientX, clientY) => {
        const host = root.current, wordNode = word.current;
        if (!host || !wordNode || !pack.length)
            return;
        const bounds = host.getBoundingClientRect();
        let targetBounds = wordNode.getBoundingClientRect();
        if (target === 'last' && wordNode.firstChild && wordNode.firstChild.nodeType === Node.TEXT_NODE) {
            const textNode = wordNode.firstChild, lastWord = text.lastIndexOf(' ') + 1, range = document.createRange();
            range.setStart(textNode, lastWord);
            range.setEnd(textNode, text.length);
            const r = range.getBoundingClientRect();
            if (r.width)
                targetBounds = r;
        }
        const sticker = pack[nextSticker.current++ % pack.length], id = ++nextId.current, random = (Math.random() - .5);
        const x = clientX === undefined ? targetBounds.left - bounds.left + targetBounds.width * (.2 + Math.random() * .6) : Math.max(targetBounds.left - bounds.left, Math.min(targetBounds.right - bounds.left, clientX - bounds.left));
        const y = clientY === undefined ? targetBounds.top - bounds.top + targetBounds.height * .5 : Math.max(targetBounds.top - bounds.top, Math.min(targetBounds.bottom - bounds.top, clientY - bounds.top));
        setPlaced(items => [...items, { id, sticker, x, y, vx: 0, vy: 0, rotation: random * 16, spin: random * .4, peeled: false, born: performance.now(), slot: items.length }].slice(-Math.max(1, maxStickers)));
    };
    React.useEffect(() => {
        let frame = 0, last = performance.now(), alive = true;
        const animate = (now) => {
            if (!alive)
                return;
            const dt = Math.min(.04, Math.max(.001, (now - last) / 1000));
            last = now;
            let moving = false;
            const remove = [];
            placed.forEach((item, index) => {
                const node = placedNodes.current.get(item.id);
                if (!node)
                    return;
                const peelAt = item.born + Math.max(0, peelDelay) + Math.max(0, index) * Math.max(0, peelInterval);
                if (now >= peelAt && !item.peeled) {
                    item.peeled = true;
                    item.vx += wind / 100;
                    item.vy -= 40;
                    item.spin += (Math.random() - .5) * .12;
                }
                if (item.peeled) {
                    item.vx += (wind / 100) * dt;
                    item.vy += gravity * dt;
                    item.x += item.vx * dt * 60;
                    item.y += item.vy * dt * 60;
                    item.rotation += item.spin * dt * 60;
                    moving = true;
                }
                const flip = item.peeled ? Math.max(.15, 1 - Math.min(.82, Math.abs(item.rotation) * .035 + Math.abs(item.vy) * .0007 * Math.max(0, curl))) : 1;
                node.style.transform = `translate3d(${item.x}px,${item.y}px,0) translate(-50%,-50%) rotate(${item.rotation}deg) scaleY(${flip}) scale(${handScale})`;
                if (item.y > root.current?.clientHeight + 160 || item.x < -160 || item.x > (root.current?.clientWidth || 0) + 160)
                    remove.push(item.id);
            });
            if (remove.length) {
                remove.forEach(id => placedNodes.current.delete(id));
                setPlaced(items => items.filter(item => !remove.includes(item.id)));
            }
            if (moving || placed.some(item => !item.peeled))
                frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        return () => { alive = false; cancelAnimationFrame(frame); };
    }, [placed, gravity, wind, curl, peelDelay, peelInterval, handScale]);
    const move = (event) => { onPointerMove?.(event); if (event.pointerType === 'touch' || !preview.current || !root.current)
        return; const rect = root.current.getBoundingClientRect(); preview.current.style.left = `${event.clientX - rect.left}px`; preview.current.style.top = `${event.clientY - rect.top}px`; preview.current.style.opacity = pack.length ? '1' : '0'; };
    const leave = (event) => { onPointerLeave?.(event); if (preview.current)
        preview.current.style.opacity = '0'; };
    const click = (event) => { onClick?.(event); if (!event.defaultPrevented)
        place(event.clientX, event.clientY); };
    const key = (event) => { onKeyDown?.(event); if (!event.defaultPrevented && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        place();
    } };
    const Tag = as;
    return _jsxs("div", { ref: root, className: ["velocity-sticker-text", className].filter(Boolean).join(" "), role: "button", tabIndex: pack.length ? 0 : undefined, "aria-label": `${text}. Activate to place a sticker.`, onPointerMove: move, onPointerLeave: leave, onClick: click, onKeyDown: key, "data-theme": theme, style: { textAlign: align, color, fontSize, ...style }, ...props, children: [_jsx(Tag, { ref: word, className: "velocity-sticker-text__word", style: { fontSize, fontWeight, letterSpacing, lineHeight, color }, children: text }), pack.length > 0 && _jsx("span", { ref: preview, className: "velocity-sticker-text__preview", "aria-hidden": "true", children: stickerSrc(pack[0]) ? _jsx("img", { src: stickerSrc(pack[0]), alt: "", draggable: false }) : pack[0] }), placed.map(item => _jsxs("span", { ref: node => { if (node)
                    placedNodes.current.set(item.id, node);
                else
                    placedNodes.current.delete(item.id); }, className: "velocity-sticker-text__placed", style: { left: 0, top: 0, width: `${stickerSize}em`, height: `${stickerSize}em`, zIndex: item.slot + 2 }, "aria-label": stickerAlt(item.sticker), children: [stickerSrc(item.sticker) ? _jsx("img", { src: stickerSrc(item.sticker), alt: stickerAlt(item.sticker), draggable: false }) : item.sticker, _jsx("i", { "aria-hidden": "true" })] }, item.id)), _jsx("style", { children: `.velocity-sticker-text{position:relative;display:block;width:100%;max-width:100%;cursor:copy;outline-offset:8px;isolation:isolate}.velocity-sticker-text:focus-visible{outline:2px solid currentColor;border-radius:4px}.velocity-sticker-text__word{position:relative;z-index:1;display:block;width:100%;text-align:${align};overflow-wrap:anywhere}.velocity-sticker-text__preview,.velocity-sticker-text__placed{position:absolute;display:grid;place-items:center;pointer-events:none;transform:translate(-50%,-50%);transition:opacity .15s,filter .15s}.velocity-sticker-text__preview{z-index:4;width:${stickerSize}em;height:${stickerSize}em;opacity:0;filter:drop-shadow(0 4px 5px rgba(0,0,0,.22));transform:translate(-50%,-50%) scale(${handScale});font-size:1.5em}.velocity-sticker-text__placed{border-radius:18%;filter:drop-shadow(0 3px 4px rgba(0,0,0,.2));will-change:transform}.velocity-sticker-text__preview img,.velocity-sticker-text__placed img{display:block;width:100%;height:100%;object-fit:contain;border-radius:18%}.velocity-sticker-text__placed:not(:has(img)){font-size:1.65em;line-height:1}.velocity-sticker-text__placed i{position:absolute;inset:0;border-radius:18%;border:1px solid rgba(255,255,255,.65);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);pointer-events:none}.velocity-sticker-text[data-theme="dark"] .velocity-sticker-text__placed i{background:linear-gradient(140deg,transparent 65%,rgba(0,0,0,.22))}.velocity-sticker-text[data-theme="light"] .velocity-sticker-text__placed i{background:linear-gradient(140deg,rgba(255,255,255,.14),transparent 55%)}@media(prefers-color-scheme:dark){.velocity-sticker-text[data-theme="auto"] .velocity-sticker-text__placed i{background:linear-gradient(140deg,transparent 65%,rgba(0,0,0,.22))}}@media(prefers-color-scheme:light){.velocity-sticker-text[data-theme="auto"] .velocity-sticker-text__placed i{background:linear-gradient(140deg,rgba(255,255,255,.14),transparent 55%)}}@media(prefers-reduced-motion:reduce){.velocity-sticker-text__preview,.velocity-sticker-text__placed{transition:none!important}}` })] });
}
