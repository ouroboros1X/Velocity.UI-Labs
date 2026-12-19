"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(["Jean", "Sofia"]);
    const [name, edit] = useState("");
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Expedition Group Roster</h2>
      <form className="flex flex-wrap items-center justify-between gap-3 py-3" onSubmit={e => { e.preventDefault(); if (name.trim() && !n.includes(name.trim())) {
        set([...n, name.trim()]);
        edit("");
    } }}><input className="border p-2" aria-label="Traveler" placeholder="Traveler name" value={name} onChange={e => edit(e.target.value)}/><button className="bg-zinc-900 text-white dark:bg-white dark:text-black">Add traveler</button></form>{n.map(x => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}><b>{x}</b><button onClick={() => set(n.filter(y => y !== x))}>Remove</button></div>)}<p>{n.length} travelers</p>
    </section>);
}
