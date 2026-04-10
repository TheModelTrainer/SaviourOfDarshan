'use client';

import Link from "next/link";
import { subjects, totalChapters } from "./data";

export default function Home() {
  return (
    <div className="landing">
      {/* Navigation */}
      <nav className="landing-nav" style={{ justifyContent: 'space-between' }}>
        <div className="brand">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--blue)' }}>
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
          </svg>
          Saviour of Darshan
          <span className="brand-dot" style={{ marginLeft: '-4px' }} />
        </div>
        <a 
          href="https://github.com/TheModelTrainer/SaviourOfDarshan" 
          target="_blank" 
          rel="noopener noreferrer"
          className="github-link"
          title="View source on GitHub"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      </nav>

      {/* Hero section */}
      <main className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Exam season? We got you
        </div>

        <h1 className="hero-title">
          Saviour of{" "}
          <span className="hero-title-highlight">Darshan</span>
        </h1>

        <p className="hero-subtitle">
          Sem 6 is stressful enough. So I simplified our hard PPTs into easy-to-read study guides specially for you.
          Stop stressing, start preparing.
        </p>

        <Link href="/subjects" className="hero-cta" id="start-preparation">
          Start Preparation
          <span className="hero-cta-arrow">→</span>
        </Link>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">{subjects.length}</div>
            <div className="hero-stat-label">Subjects</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">{totalChapters}</div>
            <div className="hero-stat-label">Chapters</div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', opacity: 0.8 }}>...and adding</span>
        </div>
        
        <div style={{ marginTop: '48px', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '48px auto 0' }}>
          Got notes for other subjects? Want to contribute? Check out the <a href="https://github.com/TheModelTrainer/SaviourOfDarshan" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'underline' }}>GitHub</a> and add them!
        </div>
      </main>

      {/* ===== THE BACKSTORY ===== */}
      <section className="section-backstory" id="backstory">
        <div className="section-inner">
          <div className="section-tag">📖 The Backstory</div>
          <h2 className="section-heading">Why does this exist?</h2>
          <p className="section-desc">
            Let&apos;s be real. Our professors give us PPTs as &quot;reading material&quot; and expect us to 
            understand quantum physics level concepts written in a language that even 
            <strong> Claude gives up on</strong>.
          </p>

          <div className="reason-cards">
            <div className="reason-card">
              <div className="reason-icon">📑</div>
              <h3>The Problem</h3>
              <p>
                PPTs with 150+ slides, zero explanation. And understanding <strong> Jayesh sir's </strong>lectures are harder then understanding women. (Sorry Jayesh sir, we love you but the PPTs are tough! 😭)
              </p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">🧠</div>
              <h3>The Idea</h3>
              <p>
                What if someone actually read those PPTs and explained them like a human?
                In simple words? With examples? Revolutionary, we know.
              </p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">🎯</div>
              <h3>The Result</h3>
              <p>
                This website. Every chapter simplified, organized, and ready to read. 
                No login, no ads. Just open and study.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section-how" id="how-it-works">
        <div className="section-inner">
          <div className="section-tag">⚡ How it works</div>
          <h2 className="section-heading">3 steps to not "fail"</h2>

          <div className="steps-row">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Pick a subject</h3>
              <p>Choose from the available subjects. Yes, all the painful ones are here.</p>
            </div>
            <div className="step-connector">→</div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Select a chapter</h3>
              <p>Each chapter is a complete study guide. Night-before-exam tested and approved.</p>
            </div>
            <div className="step-connector">→</div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Read & Pass</h3>
              <p>Read the simplified notes. Show up. Write the exam. Walk out with confidence (hopefully).</p>
            </div>
          </div>
        </div>
      </section>



      {/* ===== DISCLAIMER ===== */}
      <section className="section-disclaimer" id="disclaimer">
        <div className="section-inner">
          <div className="disclaimer-box">
            <h3>⚠️ Disclaimer</h3>
            <ul className="disclaimer-list">
              <li>This website is <strong>not officially affiliated</strong> with any university. It&apos;s just vibes and survival instinct.</li>
              <li>We are <strong>not responsible</strong> if you actually start enjoying studying.</li>
              <li>Side effects may include: <em>confidence before exam, less panic, and wondering why professors can&apos;t explain like this.</em></li>
              <li>If a professor finds this — <strong>sir/ma&apos;am, we love your teaching, this is just &quot;extra reference material&quot;</strong> 🙏</li>
              <li><strong>No guarantee of passing, lol.</strong> We provide the notes, you provide the padhai.</li>
            </ul>
          </div>
        </div>
      </section>



      {/* ===== FINAL CTA ===== */}
      <section className="section-final-cta">
        <div className="section-inner">
          <h2 className="final-cta-heading">Stop scrolling. Start studying.</h2>
          <p className="final-cta-sub"><span>Jaldi se padh leta hu, fir placement ki preparation bhi to karni hai</span></p>
          <Link href="/subjects" className="hero-cta" id="start-preparation-bottom">
            Let&apos;s Go
            <span className="hero-cta-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        <p className="footer-text">
          · Saviour of Darshan ·
        </p>
        <p className="footer-sub">
          No copyright. No tracking. No nonsense. Just notes.
        </p>
        <p className="footer-easter" title="(Yes, the easter eggs exist)" style={{ fontSize: '1.2rem' }}>
          <strong>Made by Chaukadi <span style={{ fontSize: '1.7rem', verticalAlign: 'middle', marginLeft: '6px' }}>👽🌖🕷️🧄</span></strong>
        </p>
      </footer>
    </div>
  );
}
