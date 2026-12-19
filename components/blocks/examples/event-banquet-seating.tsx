"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Round · 8", "Long · 12"];
    const [g, guest] = useState(33);
    const size = n ? 12 : 8;
    const tables = Math.ceil(g / size);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Event Banquet Seating</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Guests · {g}<input type="range" min="1" max="150" value={g} onChange={e => guest(+e.target.value)}/></label><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><div className="my-4 flex flex-wrap gap-2">{Array.from({ length: tables }, (_, i) => <span key={i} className={"grid h-10 place-items-center bg-amber-400 text-black " + (n ? "w-20" : "w-10 rounded-full")}>{i + 1}</span>)}</div>{tables} tables · {tables * size - g} spare seats
    </section>);
}
