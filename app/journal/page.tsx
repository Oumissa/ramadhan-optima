"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import DailyGuide from "../DailyGuide";
import ThemePicker from "../ThemePicker";
import { guideForDay } from "../dailyGuideData";
import { Chevron, Crescent, Tick } from "../icons";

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

const clamp = (value: unknown, min: number, max: number, fallback: number) => {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fallback;
};

const normalizeEntry = (raw: unknown): Entry => {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return blank;
  const r = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    intention: str(r.intention),
    quran: str(r.quran),
    dua: str(r.dua),
    gratitude: str(r.gratitude),
    reflection: str(r.reflection),
    tasks: Array.from({ length: blank.tasks.length }, (_, i) => Array.isArray(r.tasks) ? str(r.tasks[i]) : ""),
    done: Array.from({ length: blank.done.length }, (_, i) => Array.isArray(r.done) && Boolean(r.done[i])),
    salah: Array.from({ length: prayers.length }, (_, i) => Array.isArray(r.salah) && Boolean(r.salah[i])),
    quranRead: clamp(r.quranRead, 0, DAYS, 0),
    quranGoal: clamp(r.quranGoal, 1, DAYS, 1),
    trackTranslation: Boolean(r.trackTranslation),
    translationRead: clamp(r.translationRead, 0, DAYS, 0),
  };
};

const parseEntries = (saved: string): Record<number, Entry> => {
  const parsed: unknown = JSON.parse(saved);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  const result: Record<number, Entry> = {};
  for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
    const d = Number(key);
    if (Number.isInteger(d) && d >= 1 && d <= DAYS) result[d] = normalizeEntry(value);
  }
  return result;
};

const pct = (value: number, goal: number) =>
  goal <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((value / goal) * 100)));

function WritingSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return <section className={open ? "section writing is-open" : "section writing"} aria-labelledby={id}>
    <div className="section-head">
      <h3 id={id}>
        <button type="button" className="section-toggle" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span>{title}</span>
          <Chevron dir="down" />
        </button>
      </h3>
    </div>
    {open && <div className="writing-body">{children}</div>}
  </section>;
}

export default function JournalPage() {
  const [day, setDay] = useState(1);
  const [entries, setEntries] = useState<Record<number, Entry>>({});
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const current: Entry = entries[day] ?? blank;
  const [goalInput, setGoalInput] = useState(() => String(current.quranGoal));

  useEffect(() => {
    setGoalInput(String(current.quranGoal));
  }, [day, current.quranGoal]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setEntries(parseEntries(saved));
    } catch {}
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try { setEntries(e.newValue ? parseEntries(e.newValue) : {}); } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [entries, ready]);

  const update = <K extends keyof Entry>(field: K, value: Entry[K]) =>
    setEntries(old => ({ ...old, [day]: { ...(old[day] ?? blank), [field]: value } }));

  const toggleAt = (field: "done" | "salah", i: number) => {
    const next = [...current[field]];
    next[i] = !next[i];
    update(field, next);
  };

  const changeNumber = (field: "quranRead" | "quranGoal" | "translationRead", value: number) => {
    const minimum = field === "quranGoal" ? 1 : 0;
    update(field, clamp(value, minimum, DAYS, minimum));
  };

  const activeDays = useMemo(
    () => new Set(Object.entries(entries).filter(([, e]) => hasActivity(e)).map(([d]) => Number(d))),
    [entries],
  );
  const salahCompleted = current.salah.filter(Boolean).length;
  const goalsCompleted = current.done.filter(Boolean).length;

  const prayer = (name: string, i: number) =>
    <button type="button" key={name} className={current.salah[i] ? "check-row is-done" : "check-row"} aria-pressed={current.salah[i]} onClick={() => toggleAt("salah", i)}>
      <Tick /><span>{name}</span>
    </button>;

  const stepper = (label: string, field: "quranRead" | "translationRead") =>
    <div className="stepper">
      <div className="stepper-label"><span>{label}</span><span className="num">{current[field]}<small> / {current.quranGoal} juz</small></span></div>
      <div className="stepper-row">
        <button type="button" className="round" aria-label={`Remove one juz of ${label.toLowerCase()}`} onClick={() => changeNumber(field, current[field] - 1)} disabled={current[field] === 0}>−</button>
        <span className="meter" role="progressbar" aria-label={`${label} progress`} aria-valuemin={0} aria-valuemax={current.quranGoal} aria-valuenow={current[field]}><i style={{ width: pct(current[field], current.quranGoal) + "%" }} /></span>
        <button type="button" className="round" aria-label={`Add one juz of ${label.toLowerCase()}`} onClick={() => changeNumber(field, current[field] + 1)} disabled={current[field] >= DAYS}>+</button>
      </div>
    </div>;

  return <div className="shell">
    <header className="topbar">
      <Link className="brand" href="/" aria-label="Ramadhan Optima home"><Crescent /><span>Ramadhan <b>Optima</b></span></Link>
      <div className="topbar-end">
        <span className="season">1448 AH</span>
        <ThemePicker />
      </div>
    </header>

    <main className="app-layout">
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
                return <button type="button" key={d} className={`day${d === day ? " is-active" : ""}${written ? " has-entry" : ""}`}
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
            <button type="button" className="round" onClick={() => setDay(d => Math.max(1, d - 1))} disabled={day === 1} aria-label="Previous day"><Chevron dir="left" /></button>
            <button type="button" className="round" onClick={() => setDay(d => Math.min(DAYS, d + 1))} disabled={day === DAYS} aria-label="Next day"><Chevron dir="right" /></button>
          </div>
        </header>

        <DailyGuide day={day} />

        <div className="journal-grid">
          <section className="section" aria-labelledby="goals-title">
            <div className="section-head"><h3 id="goals-title">Goals</h3><span className="num">{goalsCompleted}/3</span></div>
            <p className="prompt">Three sincere intentions for today.</p>
            <div className="goal-list">
              {current.tasks.map((task, i) => <div className={current.done[i] ? "goal is-done" : "goal"} key={i}>
                <button type="button" className="check" aria-pressed={current.done[i]} aria-label={`Mark goal ${i + 1} complete`} onClick={() => toggleAt("done", i)}><Tick /></button>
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
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={DAYS}
                  value={goalInput}
                  onChange={e => {
                    const next = e.target.value;
                    setGoalInput(next);
                    if (next.trim() !== "") {
                      const n = Number(next);
                      if (Number.isFinite(n) && n >= 1) changeNumber("quranGoal", n);
                    }
                  }}
                  onBlur={() => {
                    const committed = clamp(goalInput.trim() === "" ? current.quranGoal : Number(goalInput), 1, DAYS, current.quranGoal);
                    if (committed !== current.quranGoal) changeNumber("quranGoal", committed);
                    setGoalInput(String(committed));
                  }}
                />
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

          <WritingSection id="intention-title" title="Intention">
            <p className="prompt">What would you like to carry into today?</p>
            <textarea className="ruled" aria-label="Daily intention" value={current.intention} onChange={e => update("intention", e.target.value)} placeholder="Today, I hope to…" />
          </WritingSection>

          <WritingSection id="dua-gratitude-title" title="Du’a & gratitude">
            <div className="split">
              <label><span className="label">Du’a</span>
                <textarea className="ruled" value={current.dua} onChange={e => update("dua", e.target.value)} placeholder="What would you ask of Allah?" />
              </label>
              <label><span className="label">Gratitude</span>
                <textarea className="ruled" value={current.gratitude} onChange={e => update("gratitude", e.target.value)} placeholder={`Alhamdulillah for ${guideForDay(day).gratitude}, and…`} />
              </label>
            </div>
          </WritingSection>

          <WritingSection id="reflection-title" title="Reflection">
            <p className="prompt">What felt meaningful today? What will you carry into tomorrow?</p>
            <textarea className="ruled" aria-label="Evening reflection" value={current.reflection} onChange={e => update("reflection", e.target.value)} placeholder="As I close this day…" />
          </WritingSection>
        </div>

        <footer className="journal-foot"><span className="saved-dot" aria-hidden="true" />{storageError ? "Could not save in this browser" : "Saved privately in this browser"}</footer>
      </article>
    </main>
  </div>;
}
