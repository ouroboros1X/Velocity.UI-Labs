"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useId, useEffect } from "react";
import { Button } from "../button.js";
const box = "grid gap-3 rounded-xl border bg-background p-4 text-foreground";
const input = "rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring";
function useChoices(initial, change) {
    const [values, set] = useState(initial);
    function toggle(value) { const next = values.includes(value) ? values.filter(v => v !== value) : [...values, value]; set(next); change?.(next); }
    return { values, toggle };
}
export function CheckboxTiles({ label, options, onChange }) {
    const { values, toggle } = useChoices([], onChange);
    return _jsxs("fieldset", { className: box, children: [_jsx("legend", { children: label }), options.map(value => _jsxs("label", { className: "flex cursor-pointer gap-2 rounded-md border p-3 has-checked:bg-muted", children: [_jsx("input", { type: "checkbox", checked: values.includes(value), onChange: () => toggle(value) }), value] }, value))] });
}
export function ChoiceListBox({ label, options, onChange }) {
    return _jsxs("label", { className: box, children: [label, _jsx("select", { className: input, size: Math.max(2, Math.min(8, options.length)), onChange: e => onChange?.(e.target.value), children: options.map(item => _jsx("option", { className: "rounded-md p-2", children: item }, item)) })] });
}
export function SearchableList({ label, options, onChange }) {
    const [filter, search] = useState("");
    const matches = options.filter(o => o.toLowerCase().includes(filter.toLowerCase()));
    const { values, toggle } = useChoices([], onChange);
    return _jsxs("section", { "aria-label": label, className: box, children: [_jsx("input", { className: input, type: "search", "aria-label": "Filter " + label, value: filter, onChange: e => search(e.target.value) }), matches.map(item => _jsxs("label", { className: "flex gap-2 border-b py-2", children: [_jsx("input", { type: "checkbox", checked: values.includes(item), onChange: () => toggle(item) }), item] }, item)), _jsxs("output", { children: [values.length, " selected"] })] });
}
export function ChoiceQuestion({ label, options, onChange }) {
    const name = useId();
    return _jsxs("fieldset", { className: box, children: [_jsx("legend", { children: label }), options.map(v => _jsxs("label", { className: "flex gap-2", children: [_jsx("input", { type: "radio", name: name, value: v, onChange: () => onChange?.(v) }), v] }, v))] });
}
export function RemovableTags({ label, options, onChange }) {
    const { values, toggle } = useChoices(options, onChange);
    return _jsx("div", { role: "group", "aria-label": label, className: "flex flex-wrap gap-2", children: options.map(tag => _jsxs(Button, { variant: values.includes(tag) ? "secondary" : "outline", onClick: () => toggle(tag), "aria-label": (values.includes(tag) ? "Remove " : "Restore ") + tag, children: [tag, " ", values.includes(tag) ? "×" : "+"] }, tag)) });
}
export function TimeInput({ label, initial, onChange }) {
    return _jsxs("label", { className: box, children: [label, _jsx("input", { type: "time", className: input, defaultValue: initial, onChange: e => onChange?.(e.target.value) })] });
}
export function ColorArea({ label, hue = 180, onChange }) {
    const [[s, b], set] = useState([50, 75]);
    function update(x, y) { const next = [x, y].map(v => Math.max(0, Math.min(100, Math.round(v)))); set([next[0], next[1]]); onChange?.(next[0], next[1]); }
    return _jsxs("fieldset", { className: box, children: [_jsx("legend", { children: label }), _jsx("div", { className: "relative h-40 touch-none rounded-md", style: { background: `linear-gradient(transparent,black),linear-gradient(to right,white,hsl(${hue} 100% 50%))` }, onPointerDown: e => { e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.getBoundingClientRect(); update(100 * (e.clientX - r.left) / r.width, 100 * (r.bottom - e.clientY) / r.height); }, onPointerMove: e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    const r = e.currentTarget.getBoundingClientRect();
                    update(100 * (e.clientX - r.left) / r.width, 100 * (r.bottom - e.clientY) / r.height);
                } }, children: _jsx("span", { className: "absolute size-4 -translate-1/2 rounded-full border-2 border-white shadow", style: { left: s + "%", bottom: b + "%" } }) }), _jsx("input", { "aria-label": "Saturation", type: "range", value: s, onChange: e => update(+e.target.value, b) }), _jsx("input", { "aria-label": "Brightness", type: "range", value: b, onChange: e => update(s, +e.target.value) }), _jsxs("output", { children: [s, "% \u00B7 ", b, "%"] })] });
}
export function HexColorField({ label, initial = "#168058", onChange }) {
    const [hex, set] = useState(initial), valid = /^#[A-Fa-f0-9]{6}$/.test(hex);
    return _jsxs("label", { className: box, children: [label, _jsxs("span", { className: "flex gap-3", children: [_jsx("span", { className: "size-9 rounded-md border", style: { background: valid ? hex : undefined } }), _jsx("input", { className: input, "aria-invalid": !valid, value: hex, onChange: e => { set(e.target.value); if (/^#[A-Fa-f0-9]{6}$/.test(e.target.value))
                            onChange?.(e.target.value); } })] }), !valid && _jsx("span", { role: "alert", children: "Use # and six hexadecimal digits" })] });
}
export function HueSlider({ label, initial = 0, onChange }) {
    const [h, set] = useState(initial);
    return _jsxs("label", { className: box, children: [label, _jsx("input", { type: "range", min: 0, max: 359, value: h, className: "h-4 w-full appearance-none rounded-full", style: { background: "linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)" }, onChange: e => { set(+e.target.value); onChange?.(+e.target.value); } }), _jsxs("output", { children: [h, "\u00B0"] })] });
}
export function SwatchPicker({ label, options, onChange }) {
    const [color, set] = useState(options[0]);
    return _jsx("div", { "aria-label": label, role: "group", className: "flex flex-wrap gap-2", children: options.map(value => _jsx("button", { type: "button", "aria-label": value, "aria-pressed": value === color, onClick: () => { set(value); onChange?.(value); }, className: "size-9 rounded-full border aria-pressed:ring-2 aria-pressed:ring-ring aria-pressed:ring-offset-2", style: { backgroundColor: value } }, value)) });
}
export function EmojiSearch({ entries, onChange }) {
    const [query, set] = useState(""), [choice, choose] = useState("");
    return _jsxs("section", { className: box, children: [_jsx("input", { className: input, type: "search", "aria-label": "Search emoji", value: query, onChange: e => set(e.target.value) }), _jsx("div", { className: "flex flex-wrap", children: entries.filter(e => e.name.toLowerCase().includes(query.toLowerCase())).map(e => _jsx(Button, { "aria-label": e.name, variant: "ghost", onClick: () => { choose(e.symbol); onChange?.(e.symbol); }, children: e.symbol }, e.name)) }), _jsx("output", { children: choice })] });
}
export function ConsentForm({ onSubmit, consent }) {
    const [sent, set] = useState(false);
    return _jsxs("form", { className: box, onSubmit: e => { e.preventDefault(); onSubmit(String(new FormData(e.currentTarget).get("email"))); set(true); }, children: [_jsxs("label", { children: ["Work email ", _jsx("input", { className: input, required: true, type: "email", name: "email" })] }), _jsxs("label", { children: [_jsx("input", { required: true, type: "checkbox" }), " ", consent] }), _jsx(Button, { children: "Submit" }), sent && _jsx("output", { children: "Submitted" })] });
}
export function FileDropZone({ label, onChange, multiple = true }) {
    const [files, set] = useState([]);
    function update(next) { set(next); onChange?.(next); }
    function add(list) { if (list?.length)
        update(multiple ? [...files, ...Array.from(list)] : [list[0]]); }
    return _jsxs("div", { className: box, onDragOver: e => e.preventDefault(), onDrop: e => { e.preventDefault(); add(e.dataTransfer.files); }, children: [_jsxs("label", { className: "grid gap-3 rounded-lg border border-dashed p-5", children: [label, _jsx("input", { type: "file", multiple: multiple, onChange: e => { add(e.target.files); e.target.value = ""; } })] }), files.map((file, i) => _jsxs("div", { children: [file.name, " ", _jsx(Button, { variant: "outline", "aria-label": "Remove " + file.name, onClick: () => update(files.filter((_, n) => i !== n)), children: "Remove" })] }, i))] });
}
export function UploadQueue({ upload }) {
    const [files, set] = useState([]), [state, status] = useState("Upload");
    return _jsxs("div", { className: box, children: [_jsx(FileDropZone, { label: "Add files", onChange: list => { set(list); status("Upload"); } }), _jsx(Button, { disabled: !files.length || state === "Uploading", onClick: async () => { status("Uploading"); try {
                    await upload(files);
                    status("Uploaded");
                }
                catch {
                    status("Retry");
                } }, children: state }), _jsxs("output", { children: [files.reduce((sum, f) => sum + f.size, 0), " bytes"] })] });
}
export function TextToolbar({ children }) {
    const styles = { Bold: { fontWeight: 700 }, Italic: { fontStyle: "italic" }, Underline: { textDecoration: "underline" } };
    const { values, toggle } = useChoices([]);
    return _jsxs("div", { className: box, children: [_jsx("div", { role: "group", "aria-label": "Formatting", className: "flex flex-wrap gap-2", children: Object.keys(styles).map(key => _jsx(Button, { "aria-pressed": values.includes(key), variant: values.includes(key) ? "default" : "outline", onClick: () => toggle(key), children: key }, key)) }), _jsx("div", { style: Object.assign({}, ...values.map(v => styles[v])), children: children })] });
}
export function MarkdownPreview({ text }) {
    return _jsx("article", { className: box, children: text.split("\n").map((line, i) => {
            const heading = line.match(/^#{1,3} /)?.[0];
            const Tag = heading ? ("h" + (heading.length - 1)) : "p";
            return _jsx(Tag, { className: heading ? "text-lg font-semibold" : undefined, children: line.slice(heading?.length ?? 0).split(/(\*\*.+?\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, j) => part.startsWith("**") ? _jsx("strong", { children: part.slice(2, -2) }, j) : part.startsWith("*") ? _jsx("em", { children: part.slice(1, -1) }, j) : part.startsWith("`") ? _jsx("code", { children: part.slice(1, -1) }, j) : part) }, i);
        }) });
}
export function MarkdownEditor({ initial = "", onChange }) {
    const area = useRef(null), [text, set] = useState(initial);
    function change(value) { set(value); onChange?.(value); }
    function wrap(token) { const el = area.current; const { selectionStart: a, selectionEnd: b } = el; change(text.slice(0, a) + token + text.slice(a, b) + token + text.slice(b)); requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + token.length, b + token.length); }); }
    return _jsxs("div", { className: box, children: [_jsxs("div", { className: "flex gap-2", children: [_jsx(Button, { onClick: () => wrap("**"), children: "Bold" }), _jsx(Button, { onClick: () => wrap("*"), children: "Italic" })] }), _jsx("textarea", { className: input, "aria-label": "Markdown", ref: area, value: text, onChange: e => change(e.target.value) }), _jsx(MarkdownPreview, { text: text })] });
}
export function ProgressSteps({ steps, onChange }) {
    const [index, set] = useState(0);
    function move(next) { set(next); onChange?.(next); }
    return _jsxs("section", { className: box, children: [_jsx("ol", { className: "flex flex-wrap gap-4", children: steps.map((s, i) => _jsxs("li", { "aria-current": i === index ? "step" : undefined, className: "aria-[current=step]:font-bold", children: [i < index ? "✓ " : "", s] }, i)) }), _jsxs("div", { className: "flex gap-2", children: [_jsx(Button, { disabled: !index, onClick: () => move(index - 1), children: "Back" }), _jsx(Button, { disabled: index >= steps.length - 1, onClick: () => move(index + 1), children: "Next" })] })] });
}
export function ExternalLink({ href, children }) {
    return _jsxs("a", { className: "inline-flex gap-1 underline underline-offset-4", target: "_blank", rel: "noopener noreferrer", href: href, children: [children, " ", _jsx("span", { "aria-hidden": "true", children: "\u2197" }), _jsx("span", { className: "sr-only", children: "opens in new tab" })] });
}
export function SectionNavigator({ links }) {
    const [current, set] = useState("");
    useEffect(() => { const observer = new IntersectionObserver(entries => { for (const row of entries)
        if (row.isIntersecting)
            set(row.target.id); }, { rootMargin: "0px 0px -55% 0px" }); links.forEach(link => { const el = document.getElementById(link.id); if (el)
        observer.observe(el); }); return () => observer.disconnect(); }, [links]);
    return _jsx("nav", { "aria-label": "Contents", className: "sticky top-2 z-10 flex flex-wrap gap-3 rounded-lg border bg-background p-3", children: links.map(link => _jsx("a", { href: "#" + link.id, "aria-current": link.id === current ? "location" : undefined, className: "aria-[current=location]:underline", children: link.title }, link.id)) });
}
export function CompactNavbar({ brand, links }) {
    const [open, set] = useState(false);
    return _jsxs("nav", { "aria-label": brand, className: box, children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("strong", { children: brand }), _jsx(Button, { "aria-expanded": open, onClick: () => set(!open), children: "Products" })] }), open && links.map(link => _jsx("a", { href: link.href, children: link.label }, link.href))] });
}
export function ReleaseTimeline({ events }) {
    return _jsx("ol", { className: "grid gap-3 border-l pl-4", children: events.map((event, i) => _jsx("li", { children: _jsxs("details", { children: [_jsxs("summary", { className: "cursor-pointer", children: [_jsx("time", { children: event.date }), " \u00B7 ", event.title] }), _jsx("p", { children: event.note })] }) }, i)) });
}
export function NeighborhoodMap({ points }) {
    const [active, set] = useState(points[0]);
    return _jsxs("div", { className: box, children: [_jsx("div", { className: "relative h-56 overflow-hidden rounded-lg bg-muted", style: { backgroundImage: "repeating-linear-gradient(35deg,transparent 0 40px,var(--vui-border) 40px 44px),repeating-linear-gradient(-50deg,transparent 0 56px,var(--vui-border) 56px 60px)" }, children: points.map(pt => _jsx("button", { type: "button", className: "absolute -translate-1/2 rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground", "aria-pressed": active === pt, style: { left: pt.x + "%", top: pt.y + "%" }, onClick: () => set(pt), children: pt.name }, pt.name)) }), _jsx("output", { children: active?.detail })] });
}
export function TextSpecimen({ title, lead, children }) {
    return _jsxs("article", { className: "grid max-w-prose gap-4 leading-relaxed", children: [_jsx("h2", { className: "text-3xl font-semibold tracking-tight", children: title }), lead && _jsx("p", { className: "text-lg text-muted-foreground", children: lead }), _jsx("div", { className: "space-y-3 [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_blockquote]:italic [&_code]:font-mono", children: children })] });
}
export function CopyableCode({ code, filename }) {
    const [label, set] = useState("Copy");
    return _jsxs("figure", { className: box, children: [_jsxs("figcaption", { className: "flex items-center justify-between", children: [filename, _jsx(Button, { variant: "outline", onClick: async () => { try {
                            await navigator.clipboard.writeText(code);
                            set("Copied");
                        }
                        catch {
                            set("Copy failed");
                        } }, children: label })] }), _jsx("pre", { className: "overflow-auto", children: _jsx("code", { children: code }) })] });
}
export function CodeTabs({ files }) {
    const [active, set] = useState(0);
    return _jsxs("div", { className: box, children: [_jsx("div", { className: "flex flex-wrap gap-2", children: files.map((file, i) => _jsx(Button, { variant: "outline", "aria-pressed": i === active, onClick: () => set(i), children: file.name }, file.name)) }), files[active] && _jsx(CopyableCode, { code: files[active].code, filename: files[active].name }, active)] });
}
