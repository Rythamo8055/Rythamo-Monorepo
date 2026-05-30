"use client";

import React, { useState, useEffect } from "react";

// Types for the simulator
type HabitType = "nail_biting" | "skin_picking" | "tics";
type SimulatorStage = "idle" | "urge" | "responding" | "success";

interface HabitDetails {
  name: string;
  trigger: string;
  response: string;
  icon: string;
}

const habits: Record<HabitType, HabitDetails> = {
  nail_biting: {
    name: "Nail Biting",
    trigger: "Fingertip detects a rough nail edge; hand unconsciously moves toward mouth.",
    response: "Clasp hands together on your lap, locking fingers tightly for 1 minute.",
    icon: "💅",
  },
  skin_picking: {
    name: "Skin Picking",
    trigger: "Fingertips scan the skin, finding a slight bump or texture irregularity.",
    response: "Clench fists firmly and hold arms rigidly against your sides for 1 minute.",
    icon: "✨",
  },
  tics: {
    name: "Repetitive Tics",
    trigger: "A premonitory sensory urge builds as a warm, tight sensation in the shoulder muscles.",
    response: "Gently push shoulders down, expand chest, and holds neck straight for 1 minute.",
    icon: "⚡",
  },
};

export default function Home() {
  // Simulator States
  const [selectedHabit, setSelectedHabit] = useState<HabitType>("nail_biting");
  const [stage, setStage] = useState<SimulatorStage>("idle");
  const [timer, setTimer] = useState<number>(5);

  const activeHabit = habits[selectedHabit];

  // Simulator countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (stage === "responding" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (stage === "responding" && timer === 0) {
      setStage("success");
    }
    return () => clearInterval(interval);
  }, [stage, timer]);

  const handleSimulateUrge = () => {
    setStage("urge");
  };

  const handleActivateResponse = () => {
    setStage("responding");
    setTimer(5); // Simulate a 5-second countdown instead of a full minute for demo speed
  };

  const handleReset = () => {
    setStage("idle");
    setTimer(5);
  };

  // Structured JSON-LD SEO Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Rythamo Day",
    "url": "https://app.rythamo.qzz.io",
    "description": "A clinically-backed, low-stimuli habit reversal ledger. Log urges, identify triggers, and practice competing responses to break BFRBs, nail-biting, and repetitive tics.",
    "applicationCategory": "HealthApplication",
    "operatingSystem": "Android, iOS",
    "author": {
      "@type": "Person",
      "name": "Rythamo",
    },
    "featureList": [
      "Awareness Training Tracker",
      "Competing Response Prompter",
      "Urge Ledger",
      "Progress Dashboard",
    ],
  };

  return (
    <div className="app-container">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Decorative Glow Elements */}
      <div className="ambient-glow glow-top-right"></div>
      <div className="ambient-glow glow-bottom-left"></div>

      {/* Header and Navigation */}
      <header className="site-header">
        <div className="nav-container">
          <div className="logo-wrapper">
            <div className="logo-icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#042f1a"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <span className="logo-text">Rythamo Day</span>
          </div>
          <nav aria-label="Main Navigation">
            <ul className="nav-menu">
              <li>
                <a href="#science" className="nav-link" id="nav-link-science">
                  Scientific Basis
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="nav-link" id="nav-link-how">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#deep-linking" className="nav-link" id="nav-link-linking">
                  App Links
                </a>
              </li>
              <li>
                <button className="nav-btn" id="nav-btn-download">
                  Open App
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main>
        {/* Hero Section */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="badge animate-on-load">
            <span>🔬 Clinically Backed Science</span>
          </div>
          <h1 className="hero-title animate-on-load delay-1" id="hero-heading">
            Reclaim Your Focus. <br />
            <span>Reverse Your Habits.</span>
          </h1>
          <p className="hero-subtitle animate-on-load delay-2">
            Break repetitive loops with a beautiful, low-stimuli ledger designed
            specifically for Habit Reversal Therapy (HRT). Log urges, build
            awareness, and practice incompatible behaviors natively on Android and iOS.
          </p>
          <div className="hero-ctas animate-on-load delay-3">
            <a href="#how-it-works" className="btn-primary" id="hero-btn-primary">
              Try Interactive Demo
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <button className="btn-secondary" id="hero-btn-secondary">
              Download Ledger
            </button>
          </div>
        </section>

        {/* Section 2: Interactive Habit Loop Simulator Widget */}
        <section className="section-wrapper" id="how-it-works" aria-labelledby="sim-heading">
          <div className="section-header">
            <h2 className="section-title" id="sim-heading">
              Interference Simulator
            </h2>
            <p className="section-description">
              Experience firsthand how Habit Reversal Therapy works. Select a habitual
              pattern below and witness the moment-to-moment interruption.
            </p>
          </div>

          <div className="simulator-widget">
            <div className="widget-layout">
              <div className="widget-info">
                <h3>1. Select Your Pattern</h3>
                <p>
                  Click a BFRB or tic below to simulate how the premonitory urge manifests
                  and how we introduce a physical roadblock.
                </p>

                {/* Habit Selector Grid */}
                <div className="selector-grid" role="group" aria-label="Select habit to simulate">
                  {(Object.keys(habits) as HabitType[]).map((key) => (
                    <button
                      key={key}
                      id={`selector-btn-${key}`}
                      className={`selector-btn ${selectedHabit === key ? "active" : ""}`}
                      onClick={() => {
                        setSelectedHabit(key);
                        handleReset();
                      }}
                    >
                      <span style={{ marginRight: "0.25rem" }}>{habits[key].icon}</span>
                      {habits[key].name}
                    </button>
                  ))}
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <h4 style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}>
                    The Scientific Principle
                  </h4>
                  <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.5" }}>
                    Habits and tics rely on automated neuromuscular channels. By executing a
                    <strong> Competing Response</strong> (a behavior using the exact same muscle groups
                    but incompatible with the habit) we systematically starve the urge and overwrite
                    the brain's automatic feedback loops.
                  </p>
                </div>
              </div>

              {/* Simulator Screen Box */}
              <div className="simulator-box">
                {/* Glow ring reflecting state */}
                <div className={`simulator-glow ${stage === "responding" ? "active" : ""}`}></div>

                <div className="simulator-screen">
                  {stage === "idle" && (
                    <>
                      <div className="status-indicator">
                        <span className="indicator-dot"></span>
                        Simulator Calibrated
                      </div>
                      <div className="sim-message">Status: System Idle</div>
                      <div className="competing-box">
                        No urge active. Ready to initiate training.
                      </div>
                      <button
                        className="action-btn"
                        id="sim-action-trigger"
                        onClick={handleSimulateUrge}
                      >
                        Simulate Urge / Trigger
                      </button>
                    </>
                  )}

                  {stage === "urge" && (
                    <>
                      <div className="status-indicator">
                        <span className="indicator-dot alert"></span>
                        Urge Detected
                      </div>
                      <div className="sim-message" style={{ color: "#f43f5e" }}>
                        ⚠️ Premonitory Urge Rising
                      </div>
                      <div className="competing-box">{activeHabit.trigger}</div>
                      <button
                        className="action-btn"
                        id="sim-action-respond"
                        onClick={handleActivateResponse}
                        style={{ backgroundColor: "var(--accent-base)", color: "#042f1a" }}
                      >
                        Activate Competing Response
                      </button>
                    </>
                  )}

                  {stage === "responding" && (
                    <>
                      <div className="status-indicator">
                        <span
                          className="indicator-dot active"
                          style={{ animation: "pulse 1s infinite" }}
                        ></span>
                        Training Active
                      </div>
                      <div className="sim-message" style={{ color: "var(--accent-soft)" }}>
                        Hold Competing Response... {timer}s
                      </div>
                      <div className="competing-box">{activeHabit.response}</div>
                      <button className="action-btn active" id="sim-action-holding" disabled>
                        Muscles Engaged • Bypassing Channel
                      </button>
                    </>
                  )}

                  {stage === "success" && (
                    <>
                      <div className="status-indicator">
                        <span className="indicator-dot active"></span>
                        Loop Interrupted
                      </div>
                      <div className="sim-message" style={{ color: "var(--accent-base)" }}>
                        ✓ Habit Loop Broken!
                      </div>
                      <div className="competing-box">
                        The urge has successfully dissipated. Neuropathway reset completed.
                      </div>
                      <button className="action-btn" id="sim-action-reset" onClick={handleReset}>
                        Reset Simulator
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: The Three Pillars (Scientific Core) */}
        <section className="section-wrapper" id="science" aria-labelledby="science-heading">
          <div className="section-header">
            <h2 className="section-title" id="science-heading">
              The Three Pillars of Habit Reversal
            </h2>
            <p className="section-description">
              Our app uses a strict implementation of standard Habit Reversal Training (HRT)
              guidelines, broken down into modular digital interactions.
            </p>
          </div>

          <div className="grid-three-col">
            <div className="interactive-card">
              <span className="card-num">01</span>
              <div className="card-icon" aria-hidden="true">👁️</div>
              <h3 className="card-title">Awareness Training</h3>
              <p className="card-text">
                Learn to recognize the earliest sensations (premonitory urges) preceding
                the habit. Log triggers and emotional states in our micro-ledger to identify
                subtle behavioral cues.
              </p>
            </div>

            <div className="interactive-card">
              <span className="card-num">02</span>
              <div className="card-icon" aria-hidden="true">🛡️</div>
              <h3 className="card-title">Competing Response</h3>
              <p className="card-text">
                Program a physical competing action that blocks the motor pathway. The app
                guides you with customizable isometric countdown routines designed to be
                unobtrusive and highly effective.
              </p>
            </div>

            <div className="interactive-card">
              <span className="card-num">03</span>
              <div className="card-icon" aria-hidden="true">📊</div>
              <h3 className="card-title">Progress Ledger</h3>
              <p className="card-text">
                Track your success metrics in real-time. Watch your "Urge-to-Response" ratio
                improve, and analyze logs of day-by-day habit loops diffusions without
                relying on intrusive tracking.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Split Layout Feature Showcase */}
        <section className="section-wrapper">
          <div className="split-layout">
            <div className="split-text">
              <span className="split-subtitle">Minimalist Interface</span>
              <h2 className="split-title">Zero Stimuli Ledger</h2>
              <p className="split-desc">
                High-dopamine gamification often exacerbates the underlying anxiety that triggers
                BFRBs. Rythamo Day adopts a clean, calm, brutalist inspired aesthetics to allow your
                nervous system to quiet down during tracking sessions.
              </p>
              <div className="feature-pill-list">
                <span className="feature-pill">Sleek Dark Mode</span>
                <span className="feature-pill">One-Tap Logs</span>
                <span className="feature-pill">Offline First</span>
                <span className="feature-pill">Zero Bloat</span>
              </div>
            </div>

            {/* Mockup Dashboard */}
            <div className="mockup-container" aria-label="App interface mockup">
              <div className="mockup-header">
                <div className="mockup-dots" aria-hidden="true">
                  <div className="mockup-dot"></div>
                  <div className="mockup-dot"></div>
                  <div className="mockup-dot"></div>
                </div>
                <div className="mockup-title">Urge Ledger — Today</div>
                <div style={{ width: "24px" }}></div>
              </div>

              <div className="mockup-body">
                <div className="mockup-item">
                  <div className="mockup-item-left">
                    <div className="mockup-avatar">💅</div>
                    <div className="mockup-meta">
                      <span className="mockup-label">Nail Biting Urge</span>
                      <span className="mockup-sub">10:45 AM • Boredom trigger</span>
                    </div>
                  </div>
                  <span className="mockup-badge">Diffused 5m</span>
                </div>

                <div className="mockup-item">
                  <div className="mockup-item-left">
                    <div className="mockup-avatar">⚡</div>
                    <div className="mockup-meta">
                      <span className="mockup-label">Shoulder Tic</span>
                      <span className="mockup-sub">09:12 AM • Screen fatigue</span>
                    </div>
                  </div>
                  <span className="mockup-badge">Diffused 1m</span>
                </div>

                <div className="mockup-item">
                  <div className="mockup-item-left">
                    <div className="mockup-avatar">✨</div>
                    <div className="mockup-meta">
                      <span className="mockup-label">Skin Picking Urge</span>
                      <span className="mockup-sub">Yesterday • Scanning trigger</span>
                    </div>
                  </div>
                  <span className="mockup-badge">Diffused 3m</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Deep Linking Architecture Section */}
        <section className="section-wrapper" id="deep-linking" aria-labelledby="linking-heading">
          <div className="section-header">
            <h2 className="section-title" id="linking-heading">
              Android Deep Linking Architecture
            </h2>
            <p className="section-description">
              Rythamo Day is fully optimized for deep linking. URL routing triggers direct native actions
              on the Android companion application.
            </p>
          </div>

          <div className="linking-badge-grid">
            <div className="linking-illustration" aria-hidden="true">
              🤖
            </div>
            <div className="linking-text">
              <h4>System-level Deep Integration</h4>
              <p>
                By publishing an App Links verification ledger (`.well-known/assetlinks.json`), links to
                <code>app.rythamo.qzz.io/log</code> or <code>app.rythamo.qzz.io/competing-response</code>
                will launch the Android app instantly, bypassing browser redirects.
              </p>
              <h5 style={{ marginTop: "1rem", color: "var(--text-primary)" }}>
                Active Verification Signature
              </h5>
              <div className="code-snippet">
                {`[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "io.qzz.rythamo.app",
      "sha256_cert_fingerprints": [
        "A1:B2:C3:D4:E5:F6:A7:B8:C9:D0:E1:F2:A3:B4:C5:D6:E7:F8:A9:B0..."
      ]
    }
  }
]`}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="site-footer">
        <div className="footer-container">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} Rythamo Day. Built with high-end Vanilla CSS.
          </span>
          <ul className="footer-links" aria-label="Footer Navigation">
            <li>
              <a href="#science" className="footer-link">
                Science
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="footer-link">
                Simulator
              </a>
            </li>
            <li>
              <a href="#deep-linking" className="footer-link">
                App Links
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
