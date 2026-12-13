"use client";

import { useEffect, useMemo, useState } from "react";
import DailyGuide from "./DailyGuide";
import ThemePicker from "./ThemePicker";
import { guideForDay } from "./dailyGuideData";
import { Chevron, Crescent, Tick } from "./icons";

type Entry = {
  intention: string;
  quran: string;
  dua: string;
  gratitude: string;
  reflection: string;
  tasks: string[];
  done: boolean[];
  salah: boolean[];
  quranRead: number;
  quranGoal: number;
  trackTranslation: boolean;
  translationRead: number;
};

const blank: Entry = {
  intention: "",
  quran: "",
  dua: "",
  gratitude: "",
  reflection: "",
  tasks: ["", "", ""],
  done: [false, false, false],
  salah: [false, false, false, false, false, false, false],
  quranRead: 0,
  quranGoal: 1,
  trackTranslation: false,
  translationRead: 0,
};

const STORAGE_KEY = "ramadhan-optima-v1";
const DAYS = 30;

// Indices line up with Entry.salah in saved data — keep this order.
const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Tahajjud", "Tarawih"];
const FARD = 5;

const hasActivity = (e: Partial<Entry> | undefined) => !!e && (
  !!e.done?.some(Boolean) ||
  !!e.salah?.some(Boolean) ||
  (e.quranRead ?? 0) > 0 ||
  (e.translationRead ?? 0) > 0 ||
  [e.intention, e.quran, e.dua, e.gratitude, e.reflection].some(text => text?.trim()) ||
  !!e.tasks?.some(task => task.trim())
);

const pct = (value: number, goal: number) => Math.min(100, Math.round((value / goal) * 100));

export default function Home() {
  const [day, setDay] = useState(1);
  const [entries, setEntries] = useState<Record<number, Entry>>({});
  const [ready, setReady] = useState(false);
  const current: Entry = { ...blank, ...entries[day] };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setEntries(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries, ready]);

  const update = <K extends keyof Entry>(field: K, value: Entry[K]) =>
    setEntries(old => ({ ...old, [day]: { ...blank, ...old[day], [field]: value } }));

  const toggleAt = (field: "done" | "salah", i: number) => {
    const next = [...current[field]];
    next[i] = !next[i];
    update(field, next);
  };

  const changeNumber = (field: "quranRead" | "quranGoal" | "translationRead", value: number) => {
    const minimum = field === "quranGoal" ? 1 : 0;
    update(field, Math.max(minimum, Math.min(30, Number.isFinite(value) ? value : minimum)));
  };

  const activeDays = useMemo(
    () => new Set(Object.entries(entries).filter(([, e]) => hasActivity(e)).map(([d]) => Number(d))),
    [entries],
  );
  const salahCompleted = current.salah.filter(Boolean).length;
  const goalsCompleted = current.done.filter(Boolean).length;

  const prayer = (name: string, i: number) =>
    <button key={name} className={current.salah[i] ? "check-row is-done" : "check-row"} aria-pressed={current.salah[i]} onClick={() => toggleAt("salah", i)}>
      <Tick /><span>{name}</span>
    </button>;

  const stepper = (label: string, field: "quranRead" | "translationRead") =>
    <div className="stepper">
      <div className="stepper-label"><span>{label}</span><span className="num">{current[field]}<small> / {current.quranGoal} juz</small></span></div>
      <div className="stepper-row">
        <button className="round" aria-label={`Remove one juz of ${label.toLowerCase()}`} onClick={() => changeNumber(field, current[field] - 1)} disabled={current[field] === 0}>−</button>
        <span className="meter"><i style={{ width: pct(current[field], current.quranGoal) + "%" }} /></span>
        <button className="round" aria-label={`Add one juz of ${label.toLowerCase()}`} onClick={() => changeNumber(field, current[field] + 1)}>+</button>
      </div>
    </div>;

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><Crescent /><span>Ramadhan <b>Optima</b></span></a>
      <div className="topbar-end">
        <span className="season">1448 AH</span>
        <ThemePicker />
      </div>
    </header>

    <div className="app-layout">
      <aside className="sidebar">
        <h1 className="tagline">Make this your{" "}<br /><em>best Ramadhan</em>{" "}<br />yet.</h1>

        <nav className="days" aria-label="Days of Ramadhan">
          <div className="days-head">
            <span className="label">Your days</span>
            <span className="num">{activeDays.size} of {DAYS}</span>
          </div>
          <span className="meter" role="progressbar" aria-label="Days with activity" aria-valuemin={0} aria-valuemax={DAYS} aria-valuenow={activeDays.size}>
            <i style={{ width: pct(activeDays.size, DAYS) + "%" }} />
          </span>
          <div className="day-groups">
            {[0, 1, 2].map(group => <div className="day-group" key={group}>
              {Array.from({ length: 10 }, (_, j) => {
                const d = group * 10 + j + 1;
                const written = activeDays.has(d);
                return <button key={d} className={`day${d === day ? " is-active" : ""}${written ? " has-entry" : ""}`}
                  onClick={() => setDay(d)} aria-pressed={d === day} aria-label={`Day ${d}${written ? ", has entries" : ""}`}>{d}</button>;
              })}
            </div>)}
          </div>
        </nav>

        <p className="aside-quote">Small, sincere steps make a meaningful journey.</p>
      </aside>

      <article className="journal">
        <header className="journal-head">
          <h2>Day {day} <em>of Ramadhan</em></h2>
          <div className="day-nav">
            <button className="round" onClick={() => setDay(d => Math.max(1, d - 1))} disabled={day === 1} aria-label="Previous day"><Chevron dir="left" /></button>
            <button className="round" onClick={() => setDay(d => Math.min(DAYS, d + 1))} disabled={day === DAYS} aria-label="Next day"><Chevron dir="right" /></button>
          </div>
        </header>

        <DailyGuide day={day} />

        <div className="journal-grid">
          <section className="section" aria-labelledby="goals-title">
            <div className="section-head"><h3 id="goals-title">Goals</h3><span className="num">{goalsCompleted}/3</span></div>
            <p className="prompt">Three sincere intentions for today.</p>
            <div className="goal-list">
              {current.tasks.map((task, i) => <div className={current.done[i] ? "goal is-done" : "goal"} key={i}>
                <button className="check" aria-pressed={current.done[i]} aria-label={`Mark goal ${i + 1} complete`} onClick={() => toggleAt("done", i)}><Tick /></button>
                <input aria-label={`Goal ${i + 1}`} value={task} placeholder="A meaningful goal"
                  onChange={e => { const next = [...current.tasks]; next[i] = e.target.value; update("tasks", next); }} />
              </div>)}
            </div>
          </section>

          <section className="section" aria-labelledby="salah-title">
            <div className="section-head"><h3 id="salah-title">Salah</h3><span className="num">{salahCompleted}/7</span></div>
            <p className="prompt">Tap each prayer once offered.</p>
            <div className="prayer-grid">{prayers.slice(0, FARD).map((p, i) => prayer(p, i))}</div>
            <div className="prayer-grid night">{prayers.slice(FARD).map((p, i) => prayer(p, i + FARD))}</div>
          </section>

          <section className="section quran" aria-labelledby="quran-title">
            <div className="section-head">
              <h3 id="quran-title">Qur’an</h3>
              <label className="target">Target
                <input type="number" min={1} max={30} value={current.quranGoal} onChange={e => changeNumber("quranGoal", Number(e.target.value))} />
                juz
              </label>
            </div>
            {stepper("Recitation", "quranRead")}
            {current.trackTranslation && stepper("Translation", "translationRead")}
            <label className="toggle">
              <input type="checkbox" checked={current.trackTranslation} onChange={e => update("trackTranslation", e.target.checked)} />
              <span className="switch" aria-hidden="true" />Track translation
            </label>
            <details className="verse-note">
              <summary>Verse or reflection <Chevron dir="down" /></summary>
              <textarea className="ruled" aria-label="Qur’an verse or reflection" value={current.quran} onChange={e => update("quran", e.target.value)} placeholder="A verse to sit with today…" />
            </details>
          </section>

          <details className="section writing" open>
            <summary className="section-head"><h3>Intention</h3><Chevron dir="down" /></summary>
            <p className="prompt">What would you like to carry into today?</p>
            <textarea className="ruled" aria-label="Daily intention" value={current.intention} onChange={e => update("intention", e.target.value)} placeholder="Today, I hope to…" />
          </details>

          <details className="section writing" open>
            <summary className="section-head"><h3>Du’a &amp; gratitude</h3><Chevron dir="down" /></summary>
            <div className="split">
              <label><span className="label">Du’a</span>
                <textarea className="ruled" value={current.dua} onChange={e => update("dua", e.target.value)} placeholder="What would you ask of Allah?" />
              </label>
              <label><span className="label">Gratitude</span>
                <textarea className="ruled" value={current.gratitude} onChange={e => update("gratitude", e.target.value)} placeholder={`Alhamdulillah for ${guideForDay(day).gratitude}, and…`} />
              </label>
            </div>
          </details>

          <details className="section writing" open>
            <summary className="section-head"><h3>Reflection</h3><Chevron dir="down" /></summary>
            <p className="prompt">What felt meaningful today? What will you carry into tomorrow?</p>
            <textarea className="ruled" aria-label="Evening reflection" value={current.reflection} onChange={e => update("reflection", e.target.value)} placeholder="As I close this day…" />
          </details>
        </div>

        <footer className="journal-foot"><span className="saved-dot" aria-hidden="true" />Saved privately in this browser</footer>
      </article>
    </div>
  </main>;
}
