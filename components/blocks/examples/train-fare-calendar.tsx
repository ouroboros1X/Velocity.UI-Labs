"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const fare = [29, 24, 19, 25, 32, 41, 34];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Train Fare Calendar</h2>
      <div className="flex flex-wrap gap-2">{options.map((d, i) => <button key={d} className={n === i ? "bg-blue-600 text-white" : "border"} onClick={() => set(i)}>{d}<b className="block">${fare[i]}</b></button>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">Week of June 7 · {options[n]} · ${fare[n]}<button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(fare.indexOf(Math.min(...fare)))}>Lowest fare</button></div>
    </section>);
}
