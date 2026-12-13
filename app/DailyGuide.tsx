"use client";

import { useEffect, useState } from "react";
import { guideForDay } from "./dailyGuideData";

export default function DailyGuide({ day }: { day: number }) {
  const guide = guideForDay(day);
  const [open, setOpen] = useState(true);

  // Start collapsed where vertical space is tight; the summary still shows theme + tip.
  useEffect(() => {
    if (window.matchMedia("(max-width: 900px), (max-height: 790px)").matches) setOpen(false);
  }, []);

  return <details className="guide-band" open={open} onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>
      <span className="guide-theme">
        <span className="eyebrow">TODAY’S THEME</span>
        <strong title={guide.theme.text}>{guide.theme.text}</strong>
        <small>{guide.theme.ref}</small>
      </span>
      <span className="guide-tip" title={guide.tip}>✧ {guide.tip}</span>
      <span className="writing-toggle" aria-hidden="true">⌄</span>
    </summary>
    <div className="guide-body">
      <section className="guide-col">
        <div className="guide-col-head"><span className="eyebrow">DU’A OF THE DAY</span><cite>{guide.dua.ref}</cite></div>
        <p className="guide-translit">{guide.dua.transliteration}</p>
        <p className="guide-text">{guide.dua.translation}</p>
      </section>
      <section className="guide-col">
        <div className="guide-col-head"><span className="eyebrow">AYAH FOR REFLECTION</span><cite>{guide.ayah.ref}</cite></div>
        <p className="guide-text">{guide.ayah.text}</p>
      </section>
    </div>
  </details>;
}
