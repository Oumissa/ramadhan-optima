import Link from "next/link";
import ThemePicker from "./ThemePicker";
import { Crescent } from "./icons";
import "./home.css";

export default function HomePage() {
  return <div className="home-shell">
    <header className="home-nav">
      <Link className="brand" href="/" aria-label="Ramadhan Optima home"><Crescent /><span>Ramadhan <b>Optima</b></span></Link>
      <div className="home-nav-actions">
        <a className="home-nav-link" href="#journey">The journey</a>
        <ThemePicker />
        <Link className="home-nav-cta" href="/journal">Open journal <span aria-hidden="true">↗</span></Link>
      </div>
    </header>

    <main className="home-main">
      <section className="home-hero" aria-labelledby="home-title">
      <div className="home-copy">
        <div className="home-kicker"><span /> A MONTH OF PURPOSE</div>
        <h1 id="home-title">Make this your<br/><em>best Ramadhan</em><br/>yet.</h1>
        <p>Your daily reminder: eat tayyib at suhoor and iftar, enjoy quality sleep, and keep moving—for a nourished Ramadhan.</p>
        <div className="home-actions">
          <Link className="home-primary" href="/journal">Begin your journey <span aria-hidden="true">→</span></Link>
          <a className="home-secondary" href="#journey">Discover the journal <span aria-hidden="true">↓</span></a>
        </div>
        <div className="home-privacy"><span className="privacy-dot" aria-hidden="true"/> Private by design <i aria-hidden="true"/> Saved on your device</div>
      </div>

      <div className="home-art" role="img" aria-label="A preview of the peaceful Ramadhan Optima daily journal">
        <div className="home-orbit" aria-hidden="true" />
        <Crescent className="home-crescent" />
        <div className="preview-window" aria-hidden="true">
          <div className="preview-top"><span><Crescent className="preview-crescent"/> RAMADHAN OPTIMA</span><small>DAY 01 / 30</small></div>
          <div className="preview-heading"><span>YOUR DAILY JOURNAL</span><h2>Day 01 <em>of Ramadhan</em></h2></div>
          <div className="preview-guide"><span>TODAY’S THEME</span><strong>Your Lord, your creator is one</strong><small>Q21:25</small></div>
          <div className="preview-grid">
            <section className="preview-section">
              <h3>Daily goals <span>0/3</span></h3>
              <p>Three sincere intentions for today.</p>
              <div className="preview-goal"><i/><span/></div>
              <div className="preview-goal"><i/><span/></div>
              <div className="preview-goal"><i/><span/></div>
            </section>
            <section className="preview-section">
              <h3>Prayer tracker <span>2/7</span></h3>
              <p>Tap each prayer once offered.</p>
              <div className="preview-prayers">
                {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Tarawih"].map((name, i) => <div className={i < 2 ? "preview-prayer done" : "preview-prayer"} key={name}><i>{i < 2 ? "✓" : ""}</i>{name}</div>)}
              </div>
            </section>
            <section className="preview-section preview-quran">
              <h3>Qur’an <span>1 juz</span></h3>
              <p>Your daily recitation.</p>
              <div className="preview-reading"><span>Recitation</span><strong>0<small> / 1 juz</small></strong></div>
              <div className="preview-stepper"><b>−</b><span><i/></span><b>+</b></div>
              <div className="preview-translation"><i/> Track translation</div>
              <div className="preview-reflection"><span>EVENING REFLECTION</span><i/><i/><i/></div>
            </section>
          </div>
          <div className="preview-foot"><span className="privacy-dot"/> SAVED PRIVATELY IN THIS BROWSER</div>
        </div>
        <div className="preview-note" aria-hidden="true"><span>✧</span> Small, sincere steps<br/>make a meaningful journey.</div>
      </div>
      </section>

      <section className="home-rituals" id="journey" aria-label="Your daily journey">
        <div><span>01</span><p><strong>Worship with intention</strong>Set gentle goals and keep sight of your daily salah and Qur’an.</p></div>
        <div><span>02</span><p><strong>Reflect with honesty</strong>Find guidance in a daily ayah, du’a and moments of gratitude.</p></div>
        <div><span>03</span><p><strong>Grow, one day at a time</strong>Notice your progress without pressure, perfection or comparison.</p></div>
      </section>
    </main>

    <footer className="home-footer"><span>RAMADHAN OPTIMA · 1448 AH</span><span>Your month. Your intentions. Your journey.</span></footer>
  </div>;
}
