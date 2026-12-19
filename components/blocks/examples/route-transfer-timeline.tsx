"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Harbour", "Central", "Airport"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Route Transfer Timeline</h2>
      <ol className="border-l-2 border-sky-400 pl-4">{options.map((x, i) => <li key={x} className="mb-4"><code className="mr-3">0{i + 6}:15</code>{pick(i)}{n === i && <p className="mt-2">{["Board the blue line at pier 6.", "Change to the express at gate 4.", "Walk to Terminal B arrivals."][i]}</p>}</li>)}</ol>
    </section>);
}
