"use client"

import * as React from "react"

export interface AsciiArtProps extends React.HTMLAttributes<HTMLPreElement> {
  preset?: "velocity" | "wave" | "diamond"
}

const PRESETS = {
  velocity: [
    "██╗   ██╗███████╗██╗      ██████╗  ██████╗██╗████████╗██╗   ██╗",
    "██║   ██║██╔════╝██║     ██╔═══██╗██╔════╝██║╚══██╔══╝╚██╗ ██╔╝",
    "██║   ██║█████╗  ██║     ██║   ██║██║     ██║   ██║    ╚████╔╝ ",
    "╚██╗ ██╔╝██╔══╝  ██║     ██║   ██║██║     ██║   ██║     ╚██╔╝  ",
    " ╚████╔╝ ███████╗███████╗╚██████╔╝╚██████╗██║   ██║      ██║   ",
    "  ╚═══╝  ╚══════╝╚══════╝ ╚═════╝  ╚═════╝╚═╝   ╚═╝      ╚═╝   ",
  ].join("\n"),
  wave: [
    "   .~\"~._.~\"~._.~\"~._.~\"~._.~\"~._.~\"~.   ",
    "  /  ~~~   ~~~   ~~~   ~~~   ~~~   ~~~  \\ ",
    " |   *  *  *  VELOCITY  UI  LABS  *  *   |",
    "  \\  ~~~   ~~~   ~~~   ~~~   ~~~   ~~~  / ",
    "   '~._.~'~._.~'~._.~'~._.~'~._.~'~._.~'  ",
  ].join("\n"),
  diamond: [
    "        /\\        ",
    "       /  \\       ",
    "      / /\\ \\      ",
    "     / /  \\ \\     ",
    "     \\ \\  / /     ",
    "      \\ \\/ /      ",
    "       \\  /       ",
    "        \\/        ",
  ].join("\n"),
}

/** Crisp monospace Unicode block ASCII artwork display with built-in geometric presets. */
export function AsciiArt({ preset = "velocity", className, ...props }: AsciiArtProps) {
  return (
    <pre
      className={[
        "overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-950 p-5 text-center font-mono text-[10px] leading-tight text-sky-400 shadow-inner sm:text-xs",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {PRESETS[preset]}
    </pre>
  )
}
