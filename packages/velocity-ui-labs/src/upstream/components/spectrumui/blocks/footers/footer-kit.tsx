// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.
/**
 * Everything the footer blocks share: the icon set, the brand lockup, the
 * social row and the bottom bar.
 *
 * The earlier blocks inlined their own glyphs so each file copied out whole.
 * That stopped scaling once every footer needed the same wordmark, the same
 * three social marks and the same bottom bar — eighteen copies of the same
 * markup drift within a week. This ships alongside each block instead: the
 * registry item for `x-footer` lists this file too, so `npx shadcn add` writes
 * both and the block still installs in one command.
 *
 * Two icon styles live here on purpose:
 *
 *   - Utility icons — arrows, search, check, the rest — are **outline**. A
 *     filled arrow beside 13px text reads as a blob, and a filled chevron in a
 *     select looks like a warning triangle.
 *   - Social and brand marks are **solid**, because a logo drawn in outline is
 *     not that logo. These are the same paths the live site uses.
 */

import { cn } from "../../../../lib/utils.js";

type IconProps = React.SVGProps<SVGSVGElement>;

/* ── Outline utility icons ──────────────────────────────────
   One family, one grid, one stroke weight. 1.75 sits between the
   1.5 that reads correctly next to regular text and the 2 that a
   semibold label wants, which is the mix these footers run. */

function Outline({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M4.5 12h15M13 5.5l6.5 6.5L13 18.5" />
    </Outline>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Outline>
  );
}

export function IconArrowUp(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M12 19.5v-15M5.5 11 12 4.5l6.5 6.5" />
    </Outline>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </Outline>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </Outline>
  );
}

export function IconSearch(props: IconProps) {
  return (
    <Outline {...props}>
      <circle cx="11" cy="11" r="6.75" />
      <path d="m20 20-3.9-3.9" />
    </Outline>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Outline>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <Outline {...props}>
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      <path d="M15.5 5.5A2 2 0 0 0 13.5 3.5h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
    </Outline>
  );
}

export function IconLocation(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M19.5 10.5c0 5.5-7.5 11-7.5 11s-7.5-5.5-7.5-11a7.5 7.5 0 0 1 15 0Z" />
      <circle cx="12" cy="10.3" r="2.6" />
    </Outline>
  );
}

export function IconMail(props: IconProps) {
  return (
    <Outline {...props}>
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2.5" />
      <path d="m3.5 8 7.4 4.6a2 2 0 0 0 2.2 0L20.5 8" />
    </Outline>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3A19.2 19.2 0 0 1 4.4 13 19.5 19.5 0 0 1 1.4 4.4 2 2 0 0 1 3.4 2.2H6a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.4 2.1L7 10a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2Z" />
    </Outline>
  );
}

export function IconClock(props: IconProps) {
  return (
    <Outline {...props}>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 6.8V12l3.4 2" />
    </Outline>
  );
}

export function IconShield(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M12 2.75 19.75 5.6v5.8c0 4.9-3.3 8.5-7.75 10.4C7.55 19.9 4.25 16.3 4.25 11.4V5.6L12 2.75Z" />
      <path d="m8.8 11.8 2.4 2.4 4.4-4.8" />
    </Outline>
  );
}

export function IconStar(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="m12 3.5 2.72 5.5 6.08.89-4.4 4.28 1.04 6.05L12 17.36 6.56 20.22l1.04-6.05L3.2 9.89 9.28 9 12 3.5Z" />
    </Outline>
  );
}

export function IconSparkle(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M12 3.2 13.9 9 19.7 10.9 13.9 12.8 12 18.6 10.1 12.8 4.3 10.9 10.1 9 12 3.2Z" />
    </Outline>
  );
}

export function IconEnter(props: IconProps) {
  return (
    <Outline {...props}>
      <path d="M9 10.5 5 14.5l4 4" />
      <path d="M5 14.5h10a4.5 4.5 0 0 0 4.5-4.5V5.5" />
    </Outline>
  );
}

/* ── Brand and social marks ─────────────────────────────────
   Solid, because a logo drawn in outline is not that logo. */

/** Compatibility name for the Velocity UI brand mark. */
export function VelocityLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 1444 228" fill="currentColor" aria-hidden="true"
      style={{ mask: 'url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM4MCAyNjAgMTQ0NCAyMjgiIHZlcnNpb249IjEuMSI+Cgk8cGF0aCBkPSJNIDEwODYgMzQ5IEwgMTA4NiA0MzUgMTA5Mi4zNDYgNDM1IEMgMTA5NS44MzcgNDM1LCAxMTAyLjgxMiA0MzQuNzA4LCAxMTA3Ljg0NiA0MzQuMzUwIEwgMTExNyA0MzMuNzAxIDExMTcgMzQ4LjM1MCBMIDExMTcgMjYzIDExMDEuNTAwIDI2MyBMIDEwODYgMjYzIDEwODYgMzQ5IE0gMTQxOCAyNzYuODY0IEwgMTQxOCAyOTAuNzgxIDE0MjkuOTk5IDI5MC45MzYgQyAxNDM2LjU5OCAyOTEuMDIxLCAxNDQzLjU4NSAyOTAuNzkzLCAxNDQ1LjUyNyAyOTAuNDI5IEwgMTQ0OS4wNTYgMjg5Ljc2NyAxNDQ4Ljc3OCAyNzYuNjMzIEwgMTQ0OC41MDAgMjYzLjUwMCAxNDMzLjI1MCAyNjMuMjI0IEwgMTQxOCAyNjIuOTQ4IDE0MTggMjc2Ljg2NCBNIDQxMi4yMjkgMzE5LjI1MCBDIDQyOC43NDggMzQ2Ljg4NywgNDQ3LjMwNSAzNzcuODI1LCA0NTMuNDY3IDM4OCBDIDQ1OS42MjggMzk4LjE3NSwgNDcyLjAwMSA0MTguODc1LCA0ODAuOTYyIDQzNCBDIDQ4OS45MjIgNDQ5LjEyNSwgNDk4LjMyOCA0NjMuMTg4LCA0OTkuNjQxIDQ2NS4yNTAgTCA1MDIuMDI4IDQ2OSA1NjcuNDUwIDQ2OSBMIDYzMi44NzIgNDY5IDYyNi4zMjUgNDU3LjMwMCBDIDYyMi43MjQgNDUwLjg2NiwgNjE3Ljg4MiA0NDIuNDI4LCA2MTUuNTY0IDQzOC41NTAgQyA2MTMuMjQ2IDQzNC42NzMsIDYwNy41OTggNDI0Ljk3NSwgNjAzLjAxMiA0MTcgQyA1OTQuMDE1IDQwMS4zNTEsIDU3OC42NDggMzc1LjAxMSwgNTc2LjIxOCAzNzEuMDcxIEMgNTc0LjY3MSAzNjguNTYzLCA1MzguNTQ3IDMwNS43MDAsIDUyNS4xNzggMjgyLjI1MCBMIDUxNy42MjMgMjY5IDQ0OS45MDkgMjY5IEwgMzgyLjE5NCAyNjkgNDEyLjIyOSAzMTkuMjUwIE0gNjM4LjI2MiAyNzYuMjUwIEMgNjI5LjUyOSAyOTEuNzE0LCA2MDcuMjk3IDMzMS4zMzcsIDU5Ny43ODEgMzQ4LjM5NyBMIDU4Ny43OTcgMzY2LjI5NSA1OTAuMDc0IDM3MC4zOTcgQyA1OTEuMzI3IDM3Mi42NTQsIDU5My4zMzIgMzc2LjA3NSwgNTk0LjUzMCAzNzggTCA1OTYuNzA5IDM4MS41MDAgNjQzLjgwNSAzODEuMjMxIEwgNjkwLjkwMSAzODAuOTYyIDY5OC42MjcgMzY3LjIzMSBDIDcwNS45ODIgMzU0LjE2MCwgNzExLjc0NiAzNDQuMDg4LCA3NDEuODIzIDI5MS43NTAgTCA3NTQuODk2IDI2OSA2OTguNjI2IDI2OSBMIDY0Mi4zNTcgMjY5IDYzOC4yNjIgMjc2LjI1MCBNIDE0ODAuNjY3IDI3Ny42NjcgQyAxNDgwLjMwMCAyNzguMDMzLCAxNDgwIDI4NS42NjcsIDE0ODAgMjk0LjYzMCBMIDE0ODAgMzEwLjkyOCAxNDcwLjI1MCAzMTEuMjE0IEwgMTQ2MC41MDAgMzExLjUwMCAxNDYwLjUwMCAzMjMgTCAxNDYwLjUwMCAzMzQuNTAwIDE0NzAuMTU3IDMzNC43ODUgTCAxNDc5LjgxNCAzMzUuMDcwIDE0ODAuMjQ0IDM3MS43ODUgQyAxNDgwLjcyNiA0MTIuODk5LCAxNDgwLjk2OCA0MTQuNTYwLCAxNDg3Ljc2NSA0MjMuNDg1IEMgMTQ5Ny4wODcgNDM1LjcyNiwgMTUxOC43MzcgNDQwLjAzOCwgMTU0MC4zMDcgNDMzLjk0OSBMIDE1NDQuMTEzIDQzMi44NzUgMTU0My40MjUgNDIwLjY4NyBDIDE1NDMuMDQ2IDQxMy45ODQsIDE1NDIuNjgzIDQwOC40MzQsIDE1NDIuNjE4IDQwOC4zNTMgQyAxNTQyLjU1MyA0MDguMjcyLCAxNTM5LjMwNyA0MDguODk2LCAxNTM1LjQwNSA0MDkuNzQwIEMgMTUyNy4wMzIgNDExLjU1MCwgMTUyMC4zNjUgNDEwLjg2MSwgMTUxNi40NDkgNDA3Ljc4MSBDIDE1MTEuMjYwIDQwMy43MDAsIDE1MTEgNDAxLjc1MywgMTUxMSAzNjcuMDMyIEwgMTUxMSAzMzUgMTUyNi40MDYgMzM1IEwgMTU0MS44MTIgMzM1IDE1NDIuNDEzIDMzMC4yNTAgQyAxNTQyLjc0NCAzMjcuNjM3LCAxNTQyLjgwOSAzMjIuMzUwLCAxNTQyLjU1OSAzMTguNTAwIEwgMTU0Mi4xMDMgMzExLjUwMCAxNTI2LjU1MSAzMTEuMjI1IEwgMTUxMSAzMTAuOTQ5IDE1MTEgMjkzLjk3NSBMIDE1MTEgMjc3IDE0OTYuMTY3IDI3NyBDIDE0ODguMDA4IDI3NywgMTQ4MS4wMzMgMjc3LjMwMCwgMTQ4MC42NjcgMjc3LjY2NyBNIDk5Ny4wNjQgMzA4LjEwOSBDIDk2Mi4wNDMgMzExLjQ5MywgOTM4IDMzNy44NDMsIDkzOCAzNzIuODM5IEMgOTM4IDQwMS40MjgsIDk1NC4zNTggNDIzLjgyMiwgOTgyLjUwMCA0MzMuNzYwIEMgOTkxLjg2OSA0MzcuMDY4LCAxMDEzLjYwNiA0MzguMDExLCAxMDI0Ljk2NSA0MzUuNjAyIEMgMTA0MC41MjEgNDMyLjMwMiwgMTA1NS4zNzMgNDIyLjI0MCwgMTA2My4wMTAgNDA5LjgzMCBMIDEwNjUuOTYyIDQwNS4wMzIgMTA2My4wOTkgNDAzLjU1MSBDIDEwNjEuNTI1IDQwMi43MzcsIDEwNTUuODk2IDQwMC40NDUsIDEwNTAuNTkxIDM5OC40NTggTCAxMDQwLjk0NSAzOTQuODQ0IDEwMzYuNDI1IDM5OS44NzIgQyAxMDI4Ljg5NSA0MDguMjQ4LCAxMDIyLjk3MiA0MTAuNTAwLCAxMDA4LjQ3OSA0MTAuNTAwIEMgOTk2LjkxMCA0MTAuNTAwLCA5OTYuMjA3IDQxMC4zNzYsIDk4OS43ODIgNDA3LjIxMyBDIDk4MC4wNDQgNDAyLjQyMCwgOTcyLjkxNiAzOTMuNzAyLCA5NzAuNjA0IDM4My43NTkgTCA5NjkuOTY3IDM4MS4wMTggMTAyMC43MzMgMzgwLjc1OSBMIDEwNzEuNTAwIDM4MC41MDAgMTA3MS4zNjcgMzcxLjUwMCBDIDEwNzAuNzY3IDMzMC44MTEsIDEwMzkuMzY1IDMwNC4wMjEsIDk5Ny4wNjQgMzA4LjEwOSBNIDExODEuMDIxIDMxMC4wMTUgQyAxMTUwLjI5OCAzMTguMjc2LCAxMTMxIDM0Mi4zODIsIDExMzEgMzcyLjUwMCBDIDExMzEgNDEwLjAwMywgMTE2MC4zMDAgNDM3LCAxMjAxIDQzNyBDIDEyNDEuNzgxIDQzNywgMTI2OS45NzAgNDEwLjg0MiwgMTI2OS45NzAgMzczIEMgMTI2OS45NzAgMzQzLjk0NCwgMTI1Mi45NzUgMzIwLjMxMiwgMTIyNS42MzEgMzExLjM0NSBDIDEyMTQuMjg0IDMwNy42MjUsIDExOTIuMzQ0IDMwNi45NzAsIDExODEuMDIxIDMxMC4wMTUgTSAxMzI4LjA3NyAzMTAgQyAxMjg2LjI1OCAzMjEuMjU0LCAxMjY2LjUxOCAzNjUuMzM1LCAxMjg2LjI1MyA0MDMuMzk2IEMgMTMwOC4zMjQgNDQ1Ljk2MywgMTM3OC42NjggNDQ5LjI3OSwgMTQwMS44MDQgNDA4Ljg0MyBDIDE0MDMuNTYyIDQwNS43NzAsIDE0MDUgNDAzLjAwOCwgMTQwNSA0MDIuNzA0IEMgMTQwNSA0MDIuNDAwLCAxNDAwLjE2MiA0MDAuMjk4LCAxMzk0LjI1MCAzOTguMDM0IEMgMTM4OC4zMzggMzk1Ljc2OSwgMTM4Mi41MTEgMzkzLjUwNSwgMTM4MS4zMDMgMzkzLjAwMyBDIDEzNzkuNDMyIDM5Mi4yMjYsIDEzNzguNzkzIDM5Mi41OTksIDEzNzYuOTkwIDM5NS41MTcgQyAxMzYzLjE5NSA0MTcuODM4LCAxMzI2LjM5NiA0MTQuOTAzLCAxMzE0LjQ3MiAzOTAuNTMyIEMgMTMwNS4wNzAgMzcxLjMxNiwgMTMxMi43MTEgMzQ2Ljk2NCwgMTMzMC44MzQgMzM4LjM4NiBDIDEzNDguMTQyIDMzMC4xOTUsIDEzNjYuNjE1IDMzNC43MzksIDEzNzYuODgwIDM0OS43MTIgTCAxMzc5LjA4MiAzNTIuOTI0IDEzOTEuNzM0IDM0OC40MzYgQyAxMzk4LjY5MiAzNDUuOTY4LCAxNDA0LjU1MyAzNDMuNzgwLCAxNDA0Ljc2MCAzNDMuNTc0IEMgMTQwNS40ODUgMzQyLjg0OCwgMTQwMC4xMTMgMzMzLjMyMywgMTM5Ni4xNTIgMzI4LjMxMSBDIDEzOTEuMDY3IDMyMS44NzksIDEzNzguODg0IDMxMy42OTMsIDEzNzAuMjA2IDMxMC44NzggQyAxMzYwLjMxMSAzMDcuNjcwLCAxMzM4LjQzMSAzMDcuMjEzLCAxMzI4LjA3NyAzMTAgTSA4MDYgMzExLjQzOSBDIDgwNiAzMTIuMzY3LCA4MTAuMDI4IDMyMi4xMzgsIDgxNC4zOTIgMzMxLjc5NyBDIDgxOC41MTAgMzQwLjkxMSwgODMyLjY3MyAzNzMuMTQ5LCA4NDUuNDU1IDQwMi41MDAgQyA4NDguNTY5IDQwOS42NTAsIDg1Mi45NzAgNDE5LjkzMSwgODU1LjIzNiA0MjUuMzQ3IEwgODU5LjM1NyA0MzUuMTk0IDg3NC45MjggNDM0LjQ5MiBDIDg4My40OTMgNDM0LjEwNiwgODkwLjgwMyA0MzMuNDk5LCA4OTEuMTcyIDQzMy4xNDUgQyA4OTEuNTQyIDQzMi43OTAsIDg5NC45ODMgNDI1LjMwMCwgODk4LjgxOSA0MTYuNTAwIEMgOTA2LjMxMyAzOTkuMzA4LCA5MDcuMjM4IDM5Ny4yMjMsIDkyOS4yMTMgMzQ4IEMgOTM3LjE5MiAzMzAuMTI1LCA5NDQuMDM5IDMxNC40ODgsIDk0NC40MjggMzEzLjI1MCBMIDk0NS4xMzUgMzExIDkyOS42OTAgMzExIEMgOTE4LjUzNCAzMTEsIDkxMy45NjcgMzExLjM0NywgOTEzLjI0NCAzMTIuMjUwIEMgOTEyLjY5NCAzMTIuOTM4LCA5MDQuNzU2IDMzMC44MjUsIDg5NS42MDQgMzUyIEMgODg2LjQ1MiAzNzMuMTc1LCA4NzguMTg1IDM5Mi4xNzEsIDg3Ny4yMzIgMzk0LjIxMyBMIDg3NS41MDAgMzk3LjkyNiA4NTguNjA1IDM1Ny4yMTMgQyA4NDkuMzEzIDMzNC44MjEsIDg0MS4yMDcgMzE1LjM3NSwgODQwLjU5MyAzMTQgTCA4MzkuNDc1IDMxMS41MDAgODIyLjczOCAzMTEuMjI2IEMgODEzLjUzMiAzMTEuMDc1LCA4MDYgMzExLjE3MSwgODA2IDMxMS40MzkgTSAxNDE4IDM3Mi45NzQgTCAxNDE4IDQzNSAxNDI2Ljc1MCA0MzQuOTkzIEMgMTQzMS41NjMgNDM0Ljk4OSwgMTQzOC41NDEgNDM0LjY5OSwgMTQ0Mi4yNTggNDM0LjM0OCBMIDE0NDkuMDE1IDQzMy43MDkgMTQ0OC43NTggMzcyLjYwNSBMIDE0NDguNTAwIDMxMS41MDAgMTQzMy4yNTAgMzExLjIyNCBMIDE0MTggMzEwLjk0OCAxNDE4IDM3Mi45NzQgTSAxNTQ3IDMxMS45NTUgQyAxNTQ3IDMxMy4xMzEsIDE1NTIuNTc2IDMyNS42MDksIDE1NjQuMDAxIDM1MCBDIDE1OTEuNDM3IDQwOC41NzEsIDE2MDAgNDI3LjUyMywgMTYwMCA0MjkuNjcwIEMgMTYwMCA0MzIuNTcyLCAxNTkwLjE2OCA0NTEuNjA4LCAxNTg3LjA3NSA0NTQuNjkzIEMgMTU4MS43MjAgNDYwLjAzNCwgMTU3My40MTYgNDYxLjE5NywgMTU2MC43NTAgNDU4LjM3OSBMIDE1NTggNDU3Ljc2NyAxNTU4IDQ3MC44MzggTCAxNTU4IDQ4My45MDkgMTU2MS43NTAgNDg0LjY4NSBDIDE1NjkuMTM4IDQ4Ni4yMTMsIDE1ODYuMTMwIDQ4NS41OTcsIDE1OTIgNDgzLjU4OSBDIDE2MDYuOTI3IDQ3OC40ODIsIDE2MTEuNDQxIDQ3Mi43MTMsIDE2MjcuNDUwIDQzOC4yODYgQyAxNjM0LjU1NyA0MjMuMDA0LCAxNjUwLjYzOCAzODguNDc4LCAxNjYzLjE4NiAzNjEuNTYyIEMgMTY3NS43MzQgMzM0LjY0NiwgMTY4NiAzMTIuMjU5LCAxNjg2IDMxMS44MTIgQyAxNjg2IDMxMC40MDEsIDE2NTUuMzg0IDMxMC44MjMsIDE2NTQuMjYwIDMxMi4yNTAgQyAxNjUzLjE4NiAzMTMuNjE0LCAxNjQ0LjE1NiAzMzQuMDA1LCAxNjI3LjkyNCAzNzEuNzE5IEMgMTYyMi4xOTEgMzg1LjA0MCwgMTYxNy4yMjQgMzk1Ljk1MiwgMTYxNi44ODYgMzk1Ljk2OSBDIDE2MTYuNTQ4IDM5NS45ODYsIDE2MTUuNDU2IDM5My44NjMsIDE2MTQuNDYwIDM5MS4yNTAgQyAxNjEzLjQ2MyAzODguNjM3LCAxNjA1LjMyNyAzNjkuNjI1LCAxNTk2LjM4MSAzNDkgTCAxNTgwLjExNCAzMTEuNTAwIDE1NjMuNTU3IDMxMS4yMjYgQyAxNTUyLjk2MiAzMTEuMDUwLCAxNTQ3IDMxMS4zMTMsIDE1NDcgMzExLjk1NSBNIDE3MjQuNjY3IDMxMS42NjcgQyAxNzIzLjEzNSAzMTMuMTk4LCAxNzIzLjk1NyAzNTUuMjE0LCAxNzI1LjYzNSAzNjEuMTk3IEMgMTcyOS4zMjggMzc0LjM1NiwgMTczOC4zNTUgMzgwLjUwMCwgMTc1NCAzODAuNTAwIEMgMTc2Ni4yMjggMzgwLjUwMCwgMTc3MS4wODIgMzc4LjgxNCwgMTc3Ny4yNjggMzcyLjQxOCBDIDE3ODQuMTc1IDM2NS4yNzUsIDE3ODUgMzYxLjIyMCwgMTc4NSAzMzQuNDE3IEwgMTc4NSAzMTAuOTA5IDE3NzguMjUwIDMxMS4yMDQgTCAxNzcxLjUwMCAzMTEuNTAwIDE3NzEgMzM1LjUwMCBDIDE3NzAuNTI1IDM1OC4zMDcsIDE3NzAuMzg5IDM1OS42NTUsIDE3NjguMjcwIDM2Mi42MjcgQyAxNzYxLjU4NCAzNzIsIDE3NDUuMzEyIDM3MS4wNzcsIDE3NDAuMjUwIDM2MS4wMzggQyAxNzM4LjExMyAzNTYuODAwLCAxNzM4IDM1NS40MzIsIDE3MzggMzMzLjc4OCBMIDE3MzggMzExIDE3MzEuNjY3IDMxMSBDIDE3MjguMTgzIDMxMSwgMTcyNS4wMzMgMzExLjMwMCwgMTcyNC42NjcgMzExLjY2NyBNIDE4MDcuOTU0IDMxOC4yMDQgQyAxODA3LjkyOCAzMjIuMjE3LCAxODA3LjgxNiAzMzcuNzYzLCAxODA3LjcwNCAzNTIuNzUwIEwgMTgwNy41MDAgMzgwIDE4MTQuNzYzIDM4MCBMIDE4MjIuMDI2IDM4MCAxODIxLjc2MyAzNDUuNzUwIEwgMTgyMS41MDAgMzExLjUwMCAxODE0Ljc1MCAzMTEuMjA0IEwgMTgwOCAzMTAuOTA5IDE4MDcuOTU0IDMxOC4yMDQgTSA5OTUuMDI0IDMzNC41MzkgQyA5ODIuODc0IDMzNy45NDcsIDk3NC4xMTQgMzQ2LjI1OCwgOTcwLjU2MSAzNTcuNzUwIEwgOTY5Ljg2NSAzNjAgMTAwNC45NTIgMzYwIEwgMTA0MC4wMzggMzYwIDEwMzkuMzkyIDM1Ny4yNTAgQyAxMDM1LjMzMCAzMzkuOTY3LCAxMDE0LjIxMiAzMjkuMTU3LCA5OTUuMDI0IDMzNC41MzkgTSAxMTkzLjY1MCAzMzUuMDQ5IEMgMTE4Mi4yNzUgMzM2Ljk1OCwgMTE3MS40NTMgMzQ1LjUyMSwgMTE2Ni4xODUgMzU2Ljc4MiBDIDExNjIuMTc3IDM2NS4zNTEsIDExNjIuMjgxIDM3OS43ODQsIDExNjYuNDE1IDM4OC43ODIgQyAxMTc3LjI5NiA0MTIuNDYzLCAxMjA4LjcyOSA0MTguMDU0LCAxMjI3LjQ1MSAzOTkuNjM5IEMgMTIzNS43NjQgMzkxLjQ2MiwgMTIzOC4zMTYgMzg1LjA4NiwgMTIzOC4zMTYgMzcyLjUwMCBDIDEyMzguMzE2IDM1Mi42NjIsIDEyMjYuNzg1IDMzOC42MzQsIDEyMDcuNTY2IDMzNS4wOTMgQyAxMjAxLjAwOSAzMzMuODg1LCAxMjAwLjU5NSAzMzMuODg0LCAxMTkzLjY1MCAzMzUuMDQ5IiBzdHJva2U9Im5vbmUiIGZpbGw9ImJsYWNrIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+) center / contain no-repeat' }} {...props}>
      <rect width="1444" height="228" />
    </svg>
  );
}

/** Compatibility export for existing consumers. */
export const SpectrumLogo = VelocityLogo;

export function IconGitHub(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.73.5.98 5.24.98 11.5c0 4.86 3.15 8.98 7.52 10.44.55.1.75-.24.75-.53v-1.86c-3.06.67-3.71-1.48-3.71-1.48-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.69 2.58 1.2 3.21.92.1-.72.38-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.45 0-1.2.43-2.19 1.14-2.96-.12-.28-.5-1.4.1-2.92 0 0 .93-.3 3.04 1.13a10.5 10.5 0 0 1 5.54 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.52.22 2.64.11 2.92.71.77 1.13 1.76 1.13 2.96 0 4.24-2.57 5.17-5.02 5.44.39.34.74 1.01.74 2.04v3.03c0 .29.2.64.76.53A11.03 11.03 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5Z" />
    </svg>
  );
}

export function IconX(props: IconProps) {
  return (
    <svg viewBox="0 0 1200 1227" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M714.163 519.284 1160.89 0H1055.03L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026Zm-145 168.544-47.468-67.894L144.011 79.694h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z" />
    </svg>
  );
}

export function IconLinkedIn(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

/* ── Brand data ─────────────────────────────────────────────
   Real routes, so the previews link somewhere rather than to `#`. */

export const VELOCITY = { name: "Example", tagline: "", url: "", copyright: "" };

export interface FooterSocial {
  label: string;
  href: string;
  icon: React.ComponentType<IconProps>;
}

export const VELOCITY_SOCIALS: FooterSocial[] = [];

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string; badge?: string }[];
}

export const VELOCITY_GROUPS: FooterLinkGroup[] = [];

export const VELOCITY_LEGAL = [];

/* ── Shared pieces ──────────────────────────────────────────
   `tone="dark"` is for the blocks that are dark in both themes, where
   `dark:` variants never fire and the light palette would be unreadable. */

export type FooterTone = 'auto' | 'dark';

/** The mark and the wordmark, locked up. */
export function BrandLockup({
  brand = VELOCITY.name,
  href = '/',
  tone = 'auto',
  className,
}: {
  brand?: string;
  href?: string;
  tone?: FooterTone;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        'inline-flex items-center gap-2.5 rounded-md transition-opacity duration-150 hover:opacity-70 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400',
        className,
      )}
    >
      <span
        className={cn(
          'grid size-7 shrink-0 place-items-center rounded-[7px]',
          tone === 'dark'
            ? 'bg-neutral-100 text-neutral-900'
            : 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900',
        )}
      >
        <VelocityLogo className="h-3.5 w-auto" />
      </span>
      <span className="whitespace-nowrap text-[14.5px] font-semibold tracking-[-0.3px]">
        {brand}
      </span>
    </a>
  );
}

/** The social row. Solid marks, 32px hit area, one hover transition. */
export function FooterSocials({
  socials = VELOCITY_SOCIALS,
  tone = 'auto',
  className,
}: {
  socials?: FooterSocial[];
  tone?: FooterTone;
  className?: string;
}) {
  if (socials.length === 0) return null;
  return (
    <ul className={cn('flex items-center gap-0.5', className)}>
      {socials.map(({ label, href, icon: Glyph }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className={cn(
              'grid size-8 place-items-center rounded-lg transition-[color,background-color] duration-150 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400',
              tone === 'dark'
                ? 'text-neutral-400 hover:bg-white/[0.07] hover:text-neutral-100'
                : 'text-neutral-400 hover:bg-black/[0.05] hover:text-neutral-900 dark:text-neutral-500 dark:hover:bg-white/[0.07] dark:hover:text-neutral-100',
            )}
          >
            <Glyph className="size-[15px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * The bottom bar every footer ends on: lockup and copyright left, utility links
 * and social marks right. One component rather than eighteen hand-rolled
 * copies, which is the only way they stay identical.
 */
export function FooterBar({
  brand = VELOCITY.name,
  copyright,
  links = VELOCITY_LEGAL,
  socials = VELOCITY_SOCIALS,
  tone = 'auto',
  showLockup = true,
  className,
}: {
  brand?: string;
  copyright?: string;
  links?: { label: string; href: string }[];
  socials?: FooterSocial[];
  tone?: FooterTone;
  showLockup?: boolean;
  className?: string;
}) {
  const muted = tone === 'dark' ? 'text-neutral-400' : 'text-neutral-500 dark:text-neutral-400';
  const hover =
    tone === 'dark'
      ? 'hover:text-neutral-100'
      : 'hover:text-neutral-900 dark:hover:text-neutral-100';
  const rule =
    tone === 'dark' ? 'border-white/[0.08]' : 'border-black/[0.07] dark:border-white/[0.08]';

  return (
    <div className={cn('border-t pt-6', rule, className)}>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {showLockup && <BrandLockup brand={brand} tone={tone} />}
          <p className={cn('text-[12px] tabular-nums', muted)}>{copyright ?? VELOCITY.copyright}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <ul className={cn('flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]', muted)}>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={cn(
                    'transition-colors duration-150 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-neutral-400',
                    hover,
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <FooterSocials socials={socials} tone={tone} className="-mr-2" />
        </div>
      </div>
    </div>
  );
}

export { VELOCITY as SPECTRUM, VELOCITY_GROUPS as SPECTRUM_GROUPS, VELOCITY_SOCIALS as SPECTRUM_SOCIALS, VELOCITY_LEGAL as SPECTRUM_LEGAL };
