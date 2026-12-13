"use client";

import { useEffect, useMemo, useState } from "react";
import DailyGuide from "./DailyGuide";
import { guideForDay } from "./dailyGuideData";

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

const prayers = [
  { name: "Fajr", color: "fajr" },
  { name: "Dhuhr", color: "dhuhr" },
  { name: "Asr", color: "asr" },
  { name: "Maghrib", color: "maghrib" },
  { name: "Isha", color: "isha" },
  { name: "Tahajjud", color: "tahajjud" },
  { name: "Tarawih", color: "tarawih" },
];

export default function Home() {
  const [day, setDay] = useState(1);
  const [entries, setEntries] = useState<Record<number, Entry>>({});
  const [ready, setReady] = useState(false);
  const current: Entry = { ...blank, ...entries[day] };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ramadhan-optima-v1");
      if (saved) setEntries(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("ramadhan-optima-v1", JSON.stringify(entries));
  }, [entries, ready]);

  const update = (field: keyof Entry, value: Entry[keyof Entry]) =>
    setEntries(old => ({ ...old, [day]: { ...blank, ...old[day], [field]: value } }));

  const completed = useMemo(() => Object.values(entries).filter(entry =>
    entry.done?.some(Boolean) ||
    entry.salah?.some(Boolean) ||
    (entry.quranRead ?? 0) > 0 ||
    (entry.translationRead ?? 0) > 0 ||
    [entry.intention, entry.quran, entry.dua, entry.gratitude, entry.reflection].some(text => text?.trim()) ||
    entry.tasks?.some(task => task.trim())
  ).length, [entries]);
  const progress = Math.round((completed / 30) * 100);
  const salahCompleted = current.salah.filter(Boolean).length;
  const goalsCompleted = current.done.filter(Boolean).length;
  const quranProgress = Math.min(100, Math.round((current.quranRead / current.quranGoal) * 100));
  const translationProgress = Math.min(100, Math.round((current.translationRead / current.quranGoal) * 100));
  const prompts = [
    "What intention would you like to carry into today?",
    "Which blessing are you most grateful for?",
    "What is one small act of goodness you can offer today?",
  ];

  const changeNumber = (field: "quranRead" | "quranGoal" | "translationRead", value: number) => {
    const minimum = field === "quranGoal" ? 1 : 0;
    update(field, Math.max(minimum, Math.min(30, value)));
  };

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="moon">☾</span> RAMADHAN <b>OPTIMA</b></a>
      <span className="topnote">A JOURNAL FOR THE SOUL</span>
      <span className="season">A SEASON OF PURPOSE · 1448 AH</span>
    </header>

    <div className="app-layout">
      <aside className="sidebar">
        <details className="arrival-card" open>
          <summary><span>YOUR ARRIVAL</span><span className="summary-action">Welcome <i>⌄</i></span></summary>
          <div className="arrival-content">
            <h1>Make this your<br/><em>best Ramadhan</em><br/>yet.</h1>
            <p>Your personal space to worship with intention, reflect with honesty and grow one sincere step at a time.</p>
            <div className="hero-meta"><span>✦ INTENTION</span><span>✦ REFLECTION</span><span>✦ GROWTH</span></div>
          </div>
        </details>

        <section className="progress-card">
          <div><div className="eyebrow">YOUR JOURNEY</div><h2>One day at a time.</h2></div>
          <div className="progress-side"><strong>{completed}<small> / 30</small></strong><span>days with activity</span></div>
          <div className="bar"><i style={{width: progress + "%"}}/></div>
        </section>

        <section className="day-panel">
          <div className="day-panel-head"><div><div className="eyebrow">YOUR DAILY PAGES</div><h3>Choose a day</h3></div><span>{day} / 30</span></div>
          <div className="day-grid">{Array.from({length:30}, (_,i) => <button key={i} onClick={() => setDay(i+1)} className={day===i+1?"day active":"day"} aria-label={`Open day ${i+1}`} aria-pressed={day===i+1}>{String(i+1).padStart(2,"0")}</button>)}</div>
          <div className="aside-note"><span>✧</span><p>Small, sincere steps make a meaningful journey.</p></div>
        </section>
      </aside>

      <article className="journal">
        <div className="journal-head">
          <div><div className="eyebrow">TODAY’S WORSHIP & REFLECTION</div><h2>Day {String(day).padStart(2,"0")} <em>of Ramadhan</em></h2></div>
          <span className="date-pill">DAY {day} / 30</span>
        </div>

        <DailyGuide day={day} />

        <div className="journal-grid">
          <section className="journal-card tracker-card goals-card">
            <div className="card-heading"><div><div className="eyebrow">SET YOUR SIGHTS</div><h3>Daily goals</h3></div><span className="count-badge">{goalsCompleted} / 3</span></div>
            <p className="prompt">Three sincere intentions for today.</p>
            <div className="task-list">{current.tasks.map((task,i)=><div className="task" key={i}>
              <span className="goal-number">0{i+1}</span>
              <input aria-label={"Daily goal "+(i+1)} value={task} onChange={e=>{const next=[...current.tasks];next[i]=e.target.value;update("tasks",next)}} placeholder="Write a meaningful goal"/>
              <button aria-label={`Mark daily goal ${i+1} complete`} aria-pressed={current.done[i]} className={current.done[i]?"check checked":"check"} onClick={()=>{const next=[...current.done];next[i]=!next[i];update("done",next)}}>{current.done[i]?"✓":""}</button>
            </div>)}</div>
            <p className="card-footnote">Small steps, meaningful change.</p>
          </section>

          <section className="journal-card tracker-card salah-card">
            <div className="card-heading"><div><div className="eyebrow">DAILY SALAH</div><h3>Prayer tracker</h3></div><span className="count-badge">{salahCompleted} / 7</span></div>
            <p className="prompt">Tap each prayer when completed.</p>
            <div className="salah-grid">{prayers.map((prayer,i)=><button key={prayer.name} className={`prayer ${prayer.color}${current.salah[i]?" completed":""}`} aria-label={`Mark ${prayer.name} complete`} aria-pressed={current.salah[i]} onClick={()=>{const next=[...current.salah];next[i]=!next[i];update("salah",next)}}>
              <span className="prayer-dot">{current.salah[i]?"✓":""}</span><span>{prayer.name}</span><small>{current.salah[i]?"Prayed":"Mark"}</small>
            </button>)}</div>
          </section>

          <section className="journal-card tracker-card quran-card">
            <div className="card-heading"><div><div className="eyebrow">QUR’AN JOURNEY</div><h3>Recitation</h3></div><span className="quran-mark" aria-hidden="true">اقرأ</span></div>
            <div className="target-line"><label htmlFor="quran-goal">Daily target</label><span><input id="quran-goal" type="number" min="1" max="30" value={current.quranGoal} onChange={e=>changeNumber("quranGoal",Number(e.target.value))}/> juz</span></div>
            <div className="recitation-progress">
              <div className="progress-label"><span>Arabic recitation</span><strong>{current.quranRead}<small> / {current.quranGoal} juz</small></strong></div>
              <div className="stepper"><button aria-label="Remove one recited juz" onClick={()=>changeNumber("quranRead",current.quranRead-1)} disabled={current.quranRead===0}>−</button><div className="mini-bar"><i style={{width:quranProgress+"%"}}/></div><button aria-label="Add one recited juz" onClick={()=>changeNumber("quranRead",current.quranRead+1)}>+</button></div>
            </div>
            <label className="translation-toggle"><input type="checkbox" checked={current.trackTranslation} onChange={e=>update("trackTranslation",e.target.checked)}/><span>Track translation</span><small>Optional</small></label>
            {current.trackTranslation && <div className="recitation-progress translation-progress">
              <div className="progress-label"><span>Translation</span><strong>{current.translationRead}<small> / {current.quranGoal} juz</small></strong></div>
              <div className="stepper"><button aria-label="Remove one translated juz" onClick={()=>changeNumber("translationRead",current.translationRead-1)} disabled={current.translationRead===0}>−</button><div className="mini-bar"><i style={{width:translationProgress+"%"}}/></div><button aria-label="Add one translated juz" onClick={()=>changeNumber("translationRead",current.translationRead+1)}>+</button></div>
            </div>}
            <details className="verse-note"><summary>Verse or reflection <span>+</span></summary><textarea aria-label="Qur’an verse or reflection" value={current.quran} onChange={e=>update("quran",e.target.value)} placeholder="Write a verse or a reflection..."/></details>
          </section>

          <details className="journal-card writing-card" open>
            <summary><span className="field-label">01 — SET YOUR INTENTION</span><span className="writing-toggle">⌄</span></summary>
            <div className="writing-content"><p className="prompt">{prompts[0]}</p><textarea aria-label="Daily intention" value={current.intention} onChange={e=>update("intention",e.target.value)} placeholder="Today, I hope to..."/></div>
          </details>

          <details className="journal-card writing-card" open>
            <summary><span className="field-label">02 — DU’A & GRATITUDE</span><span className="writing-toggle">⌄</span></summary>
            <div className="writing-content split-fields">
              <label><span>DU’A & PRAYER</span><textarea aria-label="Du’a and prayer" value={current.dua} onChange={e=>update("dua",e.target.value)} placeholder="Write your personal du’a..."/></label>
              <label><span>GRATITUDE</span><textarea aria-label="Gratitude" value={current.gratitude} onChange={e=>update("gratitude",e.target.value)} placeholder={`Alhamdulillah for ${guideForDay(day).gratitude}, and...`}/></label>
            </div>
          </details>

          <details className="journal-card writing-card" open>
            <summary><span className="field-label">03 — EVENING REFLECTION</span><span className="writing-toggle">⌄</span></summary>
            <div className="writing-content"><p className="prompt">What felt meaningful today? What would you like to carry into tomorrow?</p><textarea aria-label="Evening reflection" value={current.reflection} onChange={e=>update("reflection",e.target.value)} placeholder="As I close this day..."/></div>
          </details>
        </div>

        <div className="journal-footer"><span>✧ &nbsp; SAVED PRIVATELY IN THIS BROWSER</span><button onClick={()=>setDay(d=>Math.min(30,d+1))} disabled={day===30}>NEXT DAY &nbsp; →</button></div>
      </article>
    </div>

    <footer className="app-footer"><span>☾ &nbsp; RAMADHAN OPTIMA</span><span>{prompts[2]}</span></footer>
  </main>;
}
