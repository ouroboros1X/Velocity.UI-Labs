"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(["Eli", "Mae"]);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Brunch Waitlist</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><strong className="text-3xl font-semibold tracking-tight">{n.length * 8} min</strong><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" disabled={n.includes("You")} onClick={() => set([...n, "You"])}>{n.includes("You") ? "Joined" : "Join queue"}</button></div>{n.map((x, i) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}>{i + 1}. {x}{i === 0 && <button onClick={() => set(n.slice(1))}>Seat party</button>}</div>)}
    </section>);
}
