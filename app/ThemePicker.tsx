"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Chevron } from "./icons";
import { THEMES, THEME_STORAGE_KEY, normalizeTheme } from "./themes";

// A miniature of the journal built from inert spans. The canvas carries
// data-theme, so globals.css paints it with that theme's real tokens.
function Preview({ id }: { id: string }) {
  return <span className="tp-canvas" data-theme={id} aria-hidden="true">
    <span className="tp-rail">
      <span className="tp-line tp-line-head" />
      <span className="tp-dots"><i /><i className="on" /><i /><i /><i /><i /></span>
    </span>
    <span className="tp-paper">
      <span className="tp-line tp-title" />
      <span className="tp-band" />
      <span className="tp-cols">
        <span className="tp-col"><span className="tp-tick" /><span className="tp-rule" /><span className="tp-rule" /></span>
        <span className="tp-col"><span className="tp-meter"><i /></span><span className="tp-rule" /><span className="tp-rule" /></span>
      </span>
    </span>
  </span>;
}

export default function ThemePicker() {
  const [theme, setTheme] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // The boot script has already applied the saved theme before paint; read it back.
  useEffect(() => setTheme(normalizeTheme(document.documentElement.dataset.theme)), []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
    return () => { document.removeEventListener("pointerdown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const choose = (id: string) => {
    const next = normalizeTheme(id);
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEMES.find(t => t.id === next)!.chrome);
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
    setTheme(next);
    setOpen(false);
    trigger.current?.focus();
  };

  // Arrow keys move between cards, as a listbox promises.
  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const options = Array.from(list.current?.querySelectorAll<HTMLElement>("[role=option]") ?? []);
    const at = options.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    const columns = options.filter(o => o.offsetTop === options[0].offsetTop).length;
    const target = { ArrowLeft: at - 1, ArrowRight: at + 1, ArrowUp: at - columns, ArrowDown: at + columns, Home: 0, End: options.length - 1 }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    options[Math.max(0, Math.min(options.length - 1, target))]?.focus();
  };

  const active = THEMES.find(t => t.id === theme);

  return <div className="theme-picker" ref={root}>
    <button type="button" ref={trigger} className="theme-trigger" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)}>
      <span className="theme-swatch" aria-hidden="true" />
      <span className="theme-trigger-label"><span className="sr-only">Theme: </span>{active?.label ?? "Theme"}</span>
      <Chevron dir="down" />
    </button>
    {open && <div className="theme-popover">
      <div className="theme-popover-head"><span className="label">Theme</span><span className="hint">Saved on this device</span></div>
      <div className="theme-grid" role="listbox" aria-label="Theme" ref={list} onKeyDown={onListKey}>
        {THEMES.map(t => <button type="button" key={t.id} role="option" aria-selected={t.id === theme} className="theme-option" onClick={() => choose(t.id)}>
          <Preview id={t.id} />
          <span className="theme-option-label">{t.label}</span>
          <span className="theme-option-mood">{t.mood}</span>
        </button>)}
      </div>
    </div>}
  </div>;
}
