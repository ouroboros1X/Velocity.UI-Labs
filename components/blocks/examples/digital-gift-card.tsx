"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(1);
    const options = ["$25", "$50", "$100"];
    const [v, edit] = useState("Ada");
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Digital Gift Card</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-violet-800 p-6 text-white"><span className="text-3xl font-semibold tracking-tight">{options[n]}</span><p className="mt-14 break-words">For {v || "a friend"}</p></div><div><label>Recipient<input className="mb-4 mt-2 block w-full border p-2" maxLength={30} value={v} onChange={e => edit(e.target.value)}/></label><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div></div></div>
    </section>);
}
