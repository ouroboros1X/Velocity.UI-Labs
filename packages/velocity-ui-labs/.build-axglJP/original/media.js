"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { Button } from "../button.js";
export function AudioPlayer({ src, title = "Audio", onEnded }) { const ref = useRef(null), [playing, set] = useState(false), [time, setTime] = useState(0), [duration, setDuration] = useState(0), [error, setError] = useState(""); return _jsxs("section", { "aria-label": title, className: "grid gap-3 rounded-xl border p-5", children: [_jsx("strong", { children: title }), _jsx("audio", { ref: ref, src: src, preload: "metadata", onLoadedMetadata: e => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0), onTimeUpdate: e => setTime(e.currentTarget.currentTime), onPlay: () => set(true), onPause: () => set(false), onEnded: () => { set(false); onEnded?.(); }, onError: () => setError("Audio could not be loaded.") }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Button, { "aria-label": playing ? "Pause audio" : "Play audio", onClick: async () => { const audio = ref.current; if (playing)
                        audio.pause();
                    else
                        try {
                            await audio.play();
                            setError("");
                        }
                        catch {
                            setError("Playback is unavailable.");
                        } }, children: playing ? "Pause" : "Play" }), _jsxs("span", { children: [Math.floor(time), " / ", Math.floor(duration), "s"] })] }), _jsxs("label", { className: "grid gap-1", children: ["Seek audio", _jsx("input", { type: "range", min: "0", max: duration || 1, step: "0.01", value: Math.min(time, duration), disabled: !duration, onChange: e => { ref.current.currentTime = e.target.valueAsNumber; setTime(e.target.valueAsNumber); } })] }), _jsxs("label", { className: "grid gap-1", children: ["Volume", _jsx("input", { type: "range", min: "0", max: "1", step: "0.05", defaultValue: "1", onChange: e => { ref.current.volume = e.target.valueAsNumber; } })] }), error && _jsx("p", { role: "alert", children: error })] }); }
export function MicrophoneSelector({ onDeviceChange }) { const [devices, set] = useState([]), [selected, select] = useState(""), [status, message] = useState("Microphone access has not been requested."), alive = useRef(true); useEffect(() => { alive.current = true; const refresh = async () => { const list = await navigator.mediaDevices?.enumerateDevices(); if (alive.current && list)
    set(list.filter(d => d.kind === "audioinput")); }; navigator.mediaDevices?.addEventListener("devicechange", refresh); return () => { alive.current = false; navigator.mediaDevices?.removeEventListener("devicechange", refresh); }; }, []); async function request() { if (!navigator.mediaDevices?.getUserMedia) {
    message("Microphones require a supported browser and secure context.");
    return;
} try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(t => t.stop());
    const list = await navigator.mediaDevices.enumerateDevices();
    if (alive.current) {
        set(list.filter(d => d.kind === "audioinput"));
        message("Select an available microphone.");
    }
}
catch {
    if (alive.current)
        message("Microphone permission was denied or no device is available.");
} } return _jsxs("div", { className: "grid gap-3", children: [_jsx(Button, { onClick: request, children: "Find microphones" }), _jsxs("label", { className: "grid gap-1", children: ["Microphone", _jsxs("select", { className: "rounded border bg-background p-2", value: selected, onChange: e => { select(e.target.value); onDeviceChange?.(e.target.value); }, children: [_jsx("option", { value: "", children: "System default" }), devices.map((d, i) => _jsx("option", { value: d.deviceId, children: d.label || `Microphone ${i + 1}` }, d.deviceId))] })] }), _jsx("p", { role: "status", children: status })] }); }
export function SpeechInput({ language = "en-US", onTranscript }) { const [text, set] = useState(""), [active, toggle] = useState(false), [status, message] = useState("You can type or dictate."), ref = useRef(null); useEffect(() => () => { const r = ref.current; if (r) {
    r.onresult = null;
    r.onerror = null;
    r.onend = null;
    r.abort();
} }, []); function start() { if (active) {
    ref.current?.stop();
    return;
} const browser = window, Ctor = browser.SpeechRecognition ?? browser.webkitSpeechRecognition; if (!Ctor) {
    message("Speech recognition is unavailable. Please type your message.");
    return;
} const recognition = new Ctor(); ref.current = recognition; recognition.lang = language; recognition.continuous = false; recognition.interimResults = true; recognition.onresult = e => { const value = Array.from(e.results).map(r => r[0].transcript).join(" "); set(value); onTranscript?.(value); }; recognition.onerror = e => { message("Speech input stopped: " + e.error); toggle(false); }; recognition.onend = () => toggle(false); try {
    recognition.start();
    toggle(true);
    message("Listening…");
}
catch {
    message("Could not start speech input.");
} } return _jsxs("div", { className: "grid gap-3", children: [_jsxs("label", { className: "grid gap-1", children: ["Message", _jsx("textarea", { className: "rounded border bg-background p-3", value: text, onChange: e => { set(e.target.value); onTranscript?.(e.target.value); } })] }), _jsx(Button, { onClick: start, children: active ? "Stop dictation" : "Start dictation" }), _jsx("p", { role: "status", children: status })] }); }
export function Waveform({ samples, progress = 0, onSeek, label = "Audio waveform" }) { const value = Math.max(0, Math.min(1, progress)); return _jsxs("div", { className: "grid gap-2", children: [_jsx("svg", { viewBox: "0 0 400 80", role: "img", "aria-label": label, className: "h-20 w-full", preserveAspectRatio: "none", children: samples.slice(0, 200).map((sample, i, items) => { const height = Math.max(2, Math.min(1, Math.abs(sample)) * 76); return _jsx("rect", { x: i * 400 / items.length, y: (80 - height) / 2, width: Math.max(1, 400 / items.length - 2), height: height, rx: "1", fill: "currentColor", opacity: i / items.length <= value ? 1 : .25 }, i); }) }), onSeek && _jsxs("label", { className: "grid gap-1", children: ["Waveform position", _jsx("input", { type: "range", min: "0", max: "1", step: "0.01", value: value, onChange: e => onSeek(e.target.valueAsNumber) })] })] }); }
export function WaveformDemo() { const [progress, set] = useState(.25); return _jsx(Waveform, { samples: Array.from({ length: 48 }, (_, i) => .15 + .8 * Math.abs(Math.sin(i * .74) * Math.cos(i * .19))), progress: progress, onSeek: set }); }
