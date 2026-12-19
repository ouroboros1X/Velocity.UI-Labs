"use client"

import type { PointerEvent } from "react"
import styles from "./hover-letters.module.css"

function colorLetter({ currentTarget: letter, pointerType }: PointerEvent<HTMLSpanElement>) {
  if (pointerType !== "mouse" || !matchMedia("(any-hover: hover)").matches) return
  const previous = letter.style.getPropertyValue("--letter-hue")
  // Skip a 30-degree arc on either side of this letter's last hue.
  const hue = previous
    ? (Number(previous) + 30 + Math.floor(Math.random() * 301)) % 360
    : Math.floor(Math.random() * 360)
  letter.style.setProperty("--letter-hue", String(hue))
  letter.dataset.colored = ""
}

function releaseLetter({ currentTarget }: PointerEvent<HTMLSpanElement>) {
  delete currentTarget.dataset.colored
}

export function HoverLetters({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className={styles.text}>
      {Array.from(children, (char, index) =>
        /\s/.test(char) ? char : (
          <span
            className={styles.letter}
            key={index}
            onPointerEnter={colorLetter}
            onPointerLeave={releaseLetter}
            onPointerCancel={releaseLetter}
          >
            {char}
          </span>
        ),
      )}
    </span>
  )
}
