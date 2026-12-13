export function Crescent({ className = "crescent" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.5 14.2A8.6 8.6 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z" />
  </svg>;
}

export function Tick() {
  return <span className="tick" aria-hidden="true">
    <svg viewBox="0 0 16 16"><path d="M4 8.4 6.8 11 12 5.4" /></svg>
  </span>;
}

const chevrons = {
  left: "M10 3.5 5.5 8l4.5 4.5",
  right: "M6 3.5 10.5 8 6 12.5",
  down: "M3.5 6 8 10.5 12.5 6",
};

export function Chevron({ dir }: { dir: keyof typeof chevrons }) {
  return <svg className="chevron" viewBox="0 0 16 16" aria-hidden="true"><path d={chevrons[dir]} /></svg>;
}
