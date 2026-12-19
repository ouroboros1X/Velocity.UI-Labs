"use client";

import React, { useState } from "react";
import { Compass, Heart, Home, User } from "lucide-react";

export interface BottomNavigationBarProps {
  className?: string;
}

const TABS = [
  { id: "home", label: "Home", icon: <Home className="h-4 w-4" /> },
  { id: "explore", label: "Explore", icon: <Compass className="h-4 w-4" /> },
  { id: "saved", label: "Saved", icon: <Heart className="h-4 w-4" />, badge: 3 },
  { id: "profile", label: "Profile", icon: <User className="h-4 w-4" /> },
];

export function BottomNavigationBar({ className = "" }: BottomNavigationBarProps) {
  const [active, setActive] = useState("home");

  return (
    <nav aria-label="Mobile navigation" className={`grid w-72 grid-cols-4 rounded-2xl border border-zinc-200 bg-white p-1.5 text-[11px] shadow-md dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      {TABS.map((t) => {
        const isOn = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={`relative flex flex-col items-center gap-0.5 rounded-xl py-2 transition ${
              isOn ? "bg-indigo-500/10 font-semibold text-indigo-600 dark:text-indigo-400" : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
            {t.badge && (
              <span className="absolute top-1.5 right-3 rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">
                {t.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
