import "./brand.css"

export function Logo({ onHome }: { onHome?: () => void }) {
  return <a className="velocity-nav-brand" href="#home" aria-label="Velocity UI home" onClick={onHome} />
}
