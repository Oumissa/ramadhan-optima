"use client";

import { useEffect, useMemo, useState } from "react";

type Entry = { intention: string; quran: string; dua: string; gratitude: string; reflection: string; tasks: string[]; done: boolean[] };
const blank: Entry = { intention: "", quran: "", dua: "", gratitude: "", reflection: "", tasks: ["", "", ""], done: [false, false, false] };

export default function Home() {
  const [day, setDay] = useState(1);
  const [entries, setEntries] = useState<Record<number, Entry>>({});
  const [ready, setReady] = useState(false);
  const current = entries[day] ?? blank;
  useEffect(() => {
    try { const saved = localStorage.getItem("ramadhan-optima-v1"); if (saved) setEntries(JSON.parse(saved)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("ramadhan-optima-v1", JSON.stringify(entries)); }, [entries, ready]);
  const update = (field: keyof Entry, value: string | string[] | boolean[]) => setEntries(old => ({ ...old, [day]: { ...(old[day] ?? blank), [field]: value } }));
  const completed = useMemo(() => Object.values(entries).filter(e => e.done?.some(Boolean)).length, [entries]);
  const progress = Math.round((completed / 30) * 100);
  const prompts = ["What intention would you like to carry into today?", "Which blessing are you most grateful for?", "What is one small act of goodness you can offer today?"];
  return <main className="shell">
    <header className="topbar"><a className="brand" href="#"><span className="moon">☾</span> RAMADHAN <b>OPTIMA</b></a><span className="topnote">A JOURNAL FOR THE SOUL</span></header>
    <section className="hero">
      <div className="eyebrow">A SEASON OF PURPOSE · 1448 AH</div>
      <h1>Your month.<br/><em>Your intentions.</em><br/>Your journey.</h1>
      <p>Make room for what matters. A gentle space to plan your days, nurture your faith and notice the blessings along the way.</p>
      <div className="hero-meta"><span>✦ &nbsp; INTENTION</span><span>✦ &nbsp; REFLECTION</span><span>✦ &nbsp; GROWTH</span></div>
    </section>
    <section className="progress-card">
      <div><div className="eyebrow">YOUR RAMADHAN JOURNEY</div><h2>One day at a time.</h2><p className="muted">Your progress is saved in this browser.</p></div>
      <div className="progress-side"><strong>{completed}<small> / 30</small></strong><span>days with activity</span><div className="bar"><i style={{width: progress + "%"}}/></div></div>
    </section>
    <section className="workspace">
      <aside className="day-panel">
        <div className="eyebrow">YOUR DAILY PAGES</div><h3>Choose a day</h3>
        <div className="day-grid">{Array.from({length:30}, (_,i) => <button key={i} onClick={() => setDay(i+1)} className={day===i+1?"day active":"day"}>{String(i+1).padStart(2,"0")}</button>)}</div>
        <div className="aside-note"><span>✧</span><p>Small, sincere steps can make a meaningful journey.</p></div>
      </aside>
      <article className="journal">
        <div className="journal-head"><div><div className="eyebrow">YOUR DAILY JOURNAL</div><h2>Day {String(day).padStart(2,"0")} <em>of Ramadhan</em></h2></div><span className="date-pill">DAY {day} / 30</span></div>
        <label className="field-label">01 — SET YOUR INTENTION</label>
        <p className="prompt">{prompts[0]}</p>
        <textarea value={current.intention} onChange={e=>update("intention",e.target.value)} placeholder="Today, I hope to..." />
        <div className="two-col">
          <div><label className="field-label">02 — QUR’AN REFLECTION</label><p className="prompt">A verse to sit with today</p><textarea value={current.quran} onChange={e=>update("quran",e.target.value)} placeholder="Write a verse or a reflection..." /></div>
          <div><label className="field-label">03 — DU’A & PRAYER</label><p className="prompt">What would you like to ask of Allah?</p><textarea value={current.dua} onChange={e=>update("dua",e.target.value)} placeholder="Write your personal du’a..." /></div>
        </div>
        <label className="field-label">04 — THREE THINGS I’M GRATEFUL FOR</label>
        <p className="prompt">{prompts[1]}</p>
        <textarea value={current.gratitude} onChange={e=>update("gratitude",e.target.value)} placeholder="Today, I am grateful for..." />
        <label className="field-label">05 — MY THREE PRIORITIES</label>
        <p className="prompt">Choose a few meaningful things for today.</p>
        <div className="task-list">{current.tasks.map((task,i)=><div className="task" key={i}><input aria-label={"Priority "+(i+1)} value={task} onChange={e=>{const a=[...current.tasks];a[i]=e.target.value;update("tasks",a)}} placeholder={"Priority "+(i+1)}/><button aria-label="Mark priority complete" className={current.done[i]?"check checked":"check"} onClick={()=>{const a=[...current.done];a[i]=!a[i];update("done",a)}}>{current.done[i]?"✓":""}</button></div>)}</div>
        <label className="field-label">06 — EVENING REFLECTION</label>
        <p className="prompt">What felt meaningful today? What would you like to carry into tomorrow?</p>
        <textarea value={current.reflection} onChange={e=>update("reflection",e.target.value)} placeholder="As I close this day..." />
        <div className="journal-footer"><span>✧ &nbsp; SAVED PRIVATELY IN THIS BROWSER</span><button onClick={()=>setDay(d=>Math.min(30,d+1))} disabled={day===30}>NEXT DAY &nbsp; →</button></div>
      </article>
    </section>
    <footer><span>☾ &nbsp; RAMADHAN OPTIMA</span><span>Your month. Your intentions. Your journey.</span></footer>
  </main>;
}
