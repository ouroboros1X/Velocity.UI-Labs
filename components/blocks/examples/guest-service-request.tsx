"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Towels", "Pillows", "Water"];
    const [sent, send] = useState(false);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Guest Service Request</h2>
      {sent ? <div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950">Room 203 · {options[n]} requested<button onClick={() => send(false)}>New request</button></div> : <><p className="mb-4">Room 203 · Housekeeping</p><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><button className="mt-4 w-full bg-amber-400 text-black" onClick={() => send(true)}>Request {options[n]}</button></>}
    </section>);
}
