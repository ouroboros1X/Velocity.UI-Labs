"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["UTC−5", "UTC+1", "UTC+9"];
    const [v, edit] = useState("18:30");
    const h = Number(v.slice(0, 2)) + [-5, 1, 9][n];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Departure Time Converter</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">UTC time<input className="rounded-lg border p-2" type="time" value={v} onChange={e => edit(e.target.value)}/></label><div className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><output className="text-3xl font-semibold tracking-tight">{v ? String((h + 24) % 24).padStart(2, "0") + v.slice(2) : "—"}</output></div>{v && (h < 0 ? "Previous day" : h >= 24 ? "Next day" : "Same day")}
    </section>);
}
