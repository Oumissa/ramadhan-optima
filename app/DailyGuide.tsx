"use client";

import { useEffect, useState } from "react";
import { guideForDay } from "./dailyGuideData";
import { Chevron } from "./icons";

export default function DailyGuide({ day }: { day: number }) {
  const guide = guideForDay(day);
  const [open, setOpen] = useState(true);
  const [ready, setReady] = useState(false);

  // Start collapsed where vertical space is tight; the summary still shows theme + tip.
  useEffect(() => {
    if (window.matchMedia("(max-width: 1023px), (max-height: 820px)").matches) setOpen(false);
    setReady(true);
  }, []);

  return <details className="guide-band" open={open} data-ready={ready || undefined} onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>
      <span className="guide-theme">
        <span className="label">Today’s theme</span>
        <strong title={guide.theme.text}>{guide.theme.text}</strong>
        <small>{guide.theme.ref}</small>
      </span>
      <span className="guide-tip" title={guide.tip}>{guide.tip}</span>
      <Chevron dir="down" />
    </summary>
    <div className="guide-body">
      <section className="guide-col">
        <div className="guide-col-head"><span className="label">Du’a of the day</span><cite>{guide.dua.ref}</cite></div>
        <p className="guide-translit">{guide.dua.transliteration}</p>
        <p className="guide-text">{guide.dua.translation}</p>
      </section>
      <section className="guide-col">
        <div className="guide-col-head"><span className="label">Ayah for reflection</span><cite>{guide.ayah.ref}</cite></div>
        <p className="guide-text">{guide.ayah.text}</p>
      </section>
    </div>
  </details>;
}
