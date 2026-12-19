"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Button } from "../button.js";
import { RegistrationForm } from "./collections.js";
import { SignInCard } from "./workflows.js";
const grid = "grid min-w-0 gap-3 rounded-xl border bg-background p-4 text-foreground [&_input]:min-w-0 [&_input]:rounded-md [&_input]:border [&_input]:p-2 [&_select]:rounded-md [&_select]:border [&_select]:p-2";
const row = "flex flex-wrap items-center gap-2";
function useFilter(list, text, label = "Search") {
    const [query, set] = useState("");
    return { matches: list.filter(item => text(item).toLowerCase().includes(query.trim().toLowerCase())), field: _jsx("input", { type: "search", "aria-label": label, placeholder: label, value: query, onChange: e => set(e.target.value) }) };
}
function TaskRows({ tasks, toggle }) {
    return _jsx("ul", { className: "grid gap-2", children: tasks.map(t => _jsx("li", { children: _jsxs("label", { className: row, children: [_jsx("input", { type: "checkbox", checked: !!t.done, onChange: () => toggle(t.id) }), t.label] }) }, t.id)) });
}
function changeTask(tasks, id) { return tasks.map(t => t.id === id ? { ...t, done: !t.done } : t); }
export function ProjectDashboard({ initialTasks, onChange }) {
    const [tasks, set] = useState(initialTasks), [hide, filter] = useState(false);
    const done = tasks.filter(t => t.done).length;
    return _jsxs("section", { className: grid, children: [_jsx("h3", { children: "Project overview" }), _jsxs("output", { children: [done, " of ", tasks.length, " complete"] }), _jsx("progress", { "aria-label": "Completion", value: done, max: tasks.length || 1 }), _jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: hide, onChange: () => filter(!hide) }), " Hide completed"] }), _jsx(TaskRows, { tasks: tasks.filter(t => !hide || !t.done), toggle: id => { const next = changeTask(tasks, id); set(next); onChange?.(next); } })] });
}
export function DailyAgenda({ days, onAttendance }) {
    const [schedule, set] = useState(days), [index, select] = useState(0);
    const day = schedule[index];
    return _jsxs("section", { className: grid, children: [_jsx("div", { className: row, children: schedule.map((d, i) => _jsx(Button, { variant: "outline", "aria-pressed": i === index, onClick: () => select(i), children: d.date }, d.date)) }), day && _jsx(TaskRows, { tasks: day.sessions, toggle: id => { const sessions = changeTask(day.sessions, id); set(schedule.map((d, i) => i === index ? { ...d, sessions } : d)); onAttendance?.(day.date, id, !!sessions.find(t => t.id === id)?.done); } })] });
}
export function TeamDirectory({ people }) {
    const { matches, field } = useFilter(people, p => p.name + " " + p.role, "Find people or roles");
    return _jsxs("section", { className: grid, children: [field, matches.map(p => _jsxs("details", { children: [_jsxs("summary", { children: [p.name, " \u00B7 ", p.role] }), p.detail] }, p.name)), _jsxs("output", { children: [matches.length, " members"] })] });
}
export function MemberPermissions({ initialMembers, roles, onChange }) {
    const [members, set] = useState(initialMembers), [error, show] = useState("");
    function update(next) { set(next); onChange?.(next); }
    return _jsxs("section", { className: grid, children: [_jsxs("form", { className: row, onSubmit: e => { e.preventDefault(); const email = String(new FormData(e.currentTarget).get("email")).trim().toLowerCase(); if (members.some(m => m.email.toLowerCase() === email))
                    return show("Member already added"); update([...members, { email, role: roles[0] }]); show(""); e.currentTarget.reset(); }, children: [_jsx("input", { "aria-label": "Member email", type: "email", name: "email", required: true }), _jsx(Button, { disabled: !roles.length, children: "Add member" })] }), error && _jsx("p", { role: "alert", children: error }), members.map(user => _jsxs("label", { className: row, children: [user.email, _jsx("select", { value: user.role, onChange: e => update(members.map(m => m === user ? { ...m, role: e.target.value } : m)), children: roles.map(role => _jsx("option", { children: role }, role)) })] }, user.email))] });
}
export function OpportunityList({ initialDeals, stages, onStage }) {
    const [deals, set] = useState(initialDeals);
    const { matches, field } = useFilter(deals, d => d.account + " " + d.stage, "Search deals");
    return _jsxs("section", { className: grid, children: [field, matches.map(d => _jsxs("details", { children: [_jsxs("summary", { children: [d.account, " \u00B7 ", d.stage] }), _jsx("p", { children: d.details }), _jsxs("label", { children: ["Stage ", _jsx("select", { value: d.stage, onChange: e => { set(deals.map(x => x.id === d.id ? { ...x, stage: e.target.value } : x)); onStage?.(d.id, e.target.value); }, children: stages.map(s => _jsx("option", { children: s }, s)) })] })] }, d.id))] });
}
export function AlertInbox({ updates, onDigest }) {
    const [read, set] = useState([]), [only, filter] = useState(false);
    return _jsxs("section", { className: grid, children: [_jsxs("output", { children: [updates.filter(u => !read.includes(u.id)).length, " unread"] }), _jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: only, onChange: () => filter(!only) }), " Unread only"] }), updates.filter(u => !only || !read.includes(u.id)).map(u => _jsxs("div", { className: row, children: [u.title, _jsx(Button, { variant: "outline", onClick: () => set(read.includes(u.id) ? read.filter(id => id !== u.id) : [...read, u.id]), children: read.includes(u.id) ? "Mark unread" : "Mark read" })] }, u.id)), _jsxs("label", { children: [_jsx("input", { type: "checkbox", onChange: e => onDigest?.(e.target.checked) }), " Weekly digest"] })] });
}
export function LocalMailbox({ messages, onSend }) {
    const [archived, set] = useState([]), [archive, view] = useState(false), [sent, show] = useState(false);
    return _jsxs("section", { className: grid, children: [_jsx(Button, { variant: "outline", onClick: () => view(!archive), children: archive ? "Inbox" : "Archived" }), messages.filter(m => archived.includes(m.id) === archive).map(m => _jsxs("details", { children: [_jsx("summary", { children: m.subject }), _jsx("p", { children: m.body }), _jsx(Button, { onClick: () => set(archive ? archived.filter(id => id !== m.id) : [...archived, m.id]), children: archive ? "Restore" : "Archive" })] }, m.id)), _jsxs("form", { className: "grid gap-2", onSubmit: e => { e.preventDefault(); const data = new FormData(e.currentTarget); onSend?.(String(data.get("to")), String(data.get("body"))); show(true); e.currentTarget.reset(); }, children: [_jsx("input", { "aria-label": "To", name: "to", type: "email", required: true }), _jsx("textarea", { className: "rounded-md border p-2", "aria-label": "Message", name: "body", required: true }), _jsx(Button, { children: "Submit message" }), sent && _jsx("output", { children: "Message submitted" })] })] });
}
export function ConversationPanel({ threads, reply }) {
    const [items, set] = useState(threads), [index, select] = useState(0);
    const active = items[index];
    return _jsxs("section", { className: grid, children: [_jsx("div", { className: row, children: items.map((item, i) => _jsx(Button, { variant: "outline", "aria-pressed": i === index, onClick: () => select(i), children: item.name }, item.name)) }), _jsx("ol", { role: "log", children: active?.messages.map((text, i) => _jsx("li", { className: "break-words p-2 odd:bg-muted", children: text }, i)) }), _jsxs("form", { className: row, onSubmit: e => { e.preventDefault(); const text = String(new FormData(e.currentTarget).get("message")).trim(); if (!text || !active)
                    return; const response = reply?.(text, active.name); set(items.map((item, i) => i === index ? { ...item, messages: [...item.messages, text, ...(response ? [response] : [])] } : item)); e.currentTarget.reset(); }, children: [_jsx("input", { name: "message", required: true, "aria-label": "Message" }), _jsx(Button, { disabled: !active, children: "Send" })] }, index)] });
}
export function WorkspaceMenu({ workspaces, groups, onSwitch }) {
    const [open, set] = useState(true), [query, search] = useState("");
    return _jsxs("aside", { className: grid, children: [_jsx(Button, { variant: "outline", onClick: () => set(!open), "aria-expanded": open, children: "Navigation" }), open && _jsxs(_Fragment, { children: [_jsx("select", { "aria-label": "Workspace", onChange: e => onSwitch?.(e.target.value), children: workspaces.map(w => _jsx("option", { children: w }, w)) }), _jsx("input", { type: "search", "aria-label": "Find links", value: query, onChange: e => search(e.target.value) }), _jsx("nav", { children: groups.map(group => _jsxs("details", { open: true, children: [_jsx("summary", { children: group.title }), group.links.filter(link => link.label.toLowerCase().includes(query.toLowerCase())).map(link => _jsx("a", { className: "block p-2 underline", href: link.href, children: link.label }, link.href))] }, group.title)) })] })] });
}
export function PromptPlayground({ models, onRun }) {
    const [request, set] = useState({ model: models[0] ?? "", prompt: "", temperature: 0.5 });
    return _jsxs("section", { className: grid, children: [_jsx("select", { "aria-label": "Model", value: request.model, onChange: e => set({ ...request, model: e.target.value }), children: models.map(m => _jsx("option", { children: m }, m)) }), _jsx("textarea", { "aria-label": "Prompt", className: "rounded-md border p-2", value: request.prompt, onChange: e => set({ ...request, prompt: e.target.value }) }), _jsxs("label", { children: ["Temperature ", _jsx("input", { type: "range", min: 0, max: 2, step: 0.1, value: request.temperature, onChange: e => set({ ...request, temperature: +e.target.value }) })] }), _jsx("pre", { className: "whitespace-pre-wrap break-words", children: JSON.stringify(request, null, 2) }), onRun && _jsx(Button, { disabled: !request.prompt.trim(), onClick: () => onRun(request), children: "Run" })] });
}
export function WorkspaceSetup({ goals, onFinish }) {
    const [step, go] = useState(0), [name, set] = useState(""), [goal, pick] = useState(goals[0] ?? "");
    return _jsxs("section", { className: grid, children: [_jsx("progress", { "aria-label": "Setup", max: 3, value: Math.min(step + 1, 3) }), step === 0 ? _jsxs("label", { children: ["Workspace ", _jsx("input", { value: name, onChange: e => set(e.target.value) })] }) : step === 1 ? _jsxs("label", { children: ["Goal ", _jsx("select", { value: goal, onChange: e => pick(e.target.value), children: goals.map(g => _jsx("option", { children: g }, g)) })] }) : step === 2 ? _jsxs("p", { children: [name, " \u00B7 ", goal] }) : _jsx("output", { children: "Setup submitted" }), step < 3 && _jsxs("div", { className: row, children: [_jsx(Button, { disabled: step === 0, onClick: () => go(step - 1), children: "Back" }), _jsx(Button, { disabled: !name.trim() || (step > 0 && !goal), onClick: () => { if (step === 2)
                            onFinish(name.trim(), goal); go(step + 1); }, children: step === 2 ? "Finish" : "Continue" })] })] });
}
export function AccountSettings({ initialName, sessions, onSave }) {
    const [name, set] = useState(initialName), [alerts, toggle] = useState(true), [saved, mark] = useState(false);
    return _jsxs("section", { className: grid, children: [_jsxs("label", { children: ["Name ", _jsx("input", { value: name, onChange: e => { set(e.target.value); mark(false); } })] }), _jsxs("label", { children: [_jsx("input", { type: "checkbox", checked: alerts, onChange: () => { toggle(!alerts); mark(false); } }), " Sign-in alerts"] }), _jsxs("details", { children: [_jsx("summary", { children: "Sessions" }), sessions.map(s => _jsx("p", { children: s }, s))] }), _jsx(Button, { disabled: !name.trim(), onClick: () => { onSave?.(name, alerts); mark(true); }, children: "Save changes" }), saved && _jsx("output", { children: "Changes saved" })] });
}
export function AuthenticationPanel({ onCredentials, onRecovery, onVerify }) {
    const [mode, set] = useState("Sign in");
    return _jsxs("section", { className: grid, children: [_jsx("div", { className: row, children: ["Sign in", "Register", "Recovery"].map(m => _jsx(Button, { variant: "outline", "aria-pressed": m === mode, onClick: () => set(m), children: m }, m)) }), mode === "Sign in" ? _jsx(SignInCard, { title: "Continue", onSubmit: async (data) => { await onCredentials("login", data.email, data.password); set("Verify"); } }) : mode === "Register" ? _jsx(RegistrationForm, { onRegister: async (data) => { await onCredentials("register", data.email, data.password, data.name); set("Verify"); } }) : _jsxs("form", { className: row, onSubmit: e => { e.preventDefault(); const value = String(new FormData(e.currentTarget).get("value")); if (mode === "Recovery") {
                    onRecovery(value);
                    set("Verify");
                }
                else
                    onVerify(value); }, children: [_jsx("input", { "aria-label": mode === "Recovery" ? "Email" : "Code", name: "value", type: mode === "Recovery" ? "email" : "text", required: true }), _jsx(Button, { children: mode === "Recovery" ? "Request code" : "Verify" })] }, mode)] });
}
export function AnnouncementBanner({ messages, interval = 5000 }) {
    const [index, go] = useState(0), [paused, set] = useState(false);
    useEffect(() => { if (paused || messages.length < 2 || matchMedia("(prefers-reduced-motion:reduce)").matches)
        return; const timer = setInterval(() => go(i => (i + 1) % messages.length), Math.max(interval, 1000)); return () => clearInterval(timer); }, [paused, interval, messages.length]);
    if (!messages.length)
        return null;
    return _jsxs("aside", { className: grid, children: [_jsx("p", { children: messages[index % messages.length] }), _jsxs("div", { className: row, children: [_jsx(Button, { onClick: () => go((index + messages.length - 1) % messages.length), children: "Previous" }), _jsx(Button, { onClick: () => set(!paused), children: paused ? "Resume" : "Pause" }), _jsx(Button, { onClick: () => go((index + 1) % messages.length), children: "Next" })] })] });
}
export function BookingPicker({ slots, onBook }) {
    const [slot, set] = useState(""), [booked, confirm] = useState(false);
    return _jsxs("section", { className: grid, children: [!booked && _jsx("div", { className: row, children: slots.map(s => _jsx(Button, { variant: "outline", "aria-pressed": slot === s, onClick: () => set(s), children: s }, s)) }), _jsxs("output", { children: [booked ? "Reserved" : "Selected", " ", slot] }), _jsx(Button, { disabled: !slot, onClick: () => { if (!booked)
                    onBook?.(slot); confirm(!booked); }, children: booked ? "Reschedule" : "Book" })] });
}
export function CookiePreferences({ categories, onSave }) {
    const [saved, save] = useState();
    return _jsxs("form", { className: grid, onSubmit: e => { e.preventDefault(); const choices = new FormData(e.currentTarget).getAll("category").map(String); save(choices); onSave(choices); }, children: [_jsx("strong", { children: "Optional storage" }), categories.map(item => _jsxs("label", { children: [_jsx("input", { name: "category", type: "checkbox", value: item }), " ", item] }, item)), _jsx(Button, { children: "Save preferences" }), saved && _jsx("output", { children: saved.join(", ") || "Essential only" })] });
}
export function SearchableFAQ({ items }) {
    const { matches, field } = useFilter(items, i => i.title, "Search questions");
    return _jsxs("section", { className: grid, children: [field, matches.map(item => _jsxs("details", { children: [_jsx("summary", { children: item.title }), item.content] }, item.id)), !matches.length && _jsx("output", { children: "No matching questions" })] });
}
export function FeatureExplorer({ features }) {
    const [active, set] = useState(0);
    return _jsxs("section", { className: grid, children: [_jsx("div", { className: row, children: features.map((feature, i) => _jsx(Button, { variant: "outline", "aria-pressed": active === i, onClick: () => set(i), children: feature.title }, feature.id)) }), _jsx("div", { "aria-live": "polite", children: features[active]?.content })] });
}
export function EarlyAccessHero({ title, description, onJoin }) {
    const [joined, set] = useState(false);
    return _jsxs("section", { className: grid, children: [_jsx("h2", { className: "text-3xl font-bold", children: title }), _jsx("p", { children: description }), joined ? _jsx("output", { children: "Request submitted" }) : _jsxs("form", { className: row, onSubmit: e => { e.preventDefault(); onJoin(String(new FormData(e.currentTarget).get("email"))); set(true); }, children: [_jsx("input", { "aria-label": "Email", name: "email", required: true, type: "email" }), _jsx(Button, { children: "Request access" })] })] });
}
