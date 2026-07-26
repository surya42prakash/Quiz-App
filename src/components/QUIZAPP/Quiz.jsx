import { useState } from "react";
import questions from "../../data/questions";
import "./Quiz.css";

const TOTAL = questions.length;

const THEMES = [
  {
    id: "nebula",
    name: "Nebula",
    cyan: "#35e0ff",
    violet: "#b95bff",
    pink: "#ff5bd0",
    glow1: "rgba(53,224,255,0.12)",
    glow2: "rgba(185,91,255,0.18)",
    glow3: "rgba(255,91,208,0.10)",
    neb1: "#1a0b3d",
    neb2: "#05122e",
  },
  {
    id: "sunset",
    name: "Sunset",
    cyan: "#ff8a5c",
    violet: "#ff4fd8",
    pink: "#ffd166",
    glow1: "rgba(255,138,92,0.14)",
    glow2: "rgba(255,79,216,0.16)",
    glow3: "rgba(255,209,102,0.10)",
    neb1: "#3d0b2a",
    neb2: "#2e0512",
  },
  {
    id: "emerald",
    name: "Emerald",
    cyan: "#2be0a0",
    violet: "#6f7bff",
    pink: "#35e0ff",
    glow1: "rgba(43,224,160,0.14)",
    glow2: "rgba(111,123,255,0.16)",
    glow3: "rgba(53,224,255,0.10)",
    neb1: "#0b3d2a",
    neb2: "#051e2e",
  },
  {
    id: "aurora",
    name: "Aurora",
    cyan: "#ffd166",
    violet: "#ff5c8a",
    pink: "#b95bff",
    glow1: "rgba(255,209,102,0.14)",
    glow2: "rgba(255,92,138,0.16)",
    glow3: "rgba(185,91,255,0.10)",
    neb1: "#3d2a0b",
    neb2: "#2e0518",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState(Array(TOTAL).fill(null));
  const [bookmarked, setBookmarked] = useState(Array(TOTAL).fill(false));
  const [showStats, setShowStats] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const theme = THEMES[themeIndex];

  const q = questions[current];
  const progressPct = (current / TOTAL) * 100;

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);

    const updatedAnswers = [...answers];
    updatedAnswers[current] = idx;
    setAnswers(updatedAnswers);

    if (idx === q.answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < TOTAL) {
      setCurrent((c) => c + 1);
      setSelected(answers[current + 1]);
    } else {
      setFinished(true);
    }
  };

  const handleBack = () => {
    if (current === 0) return;
    setCurrent((c) => c - 1);
    setSelected(answers[current - 1]);
  };

  const toggleBookmark = () => {
    const updated = [...bookmarked];
    updated[current] = !updated[current];
    setBookmarked(updated);
  };

  const resetProgress = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswers(Array(TOTAL).fill(null));
    setBookmarked(Array(TOTAL).fill(false));
    setFinished(false);
  };

  const restart = () => {
    resetProgress();
  };

  const letters = ["A", "B", "C", "D"];

  const themeVars = {
    "--cyan": theme.cyan,
    "--violet": theme.violet,
    "--pink": theme.pink,
    "--glow-1": theme.glow1,
    "--glow-2": theme.glow2,
    "--glow-3": theme.glow3,
    "--neb-1": theme.neb1,
    "--neb-2": theme.neb2,
  };

  if (finished) {
    const pct = Math.round((score / TOTAL) * 100);
    return (
      <div className="quiz-app" style={themeVars}>
        <div className="quiz-card result-card">
          <div className="brand-row">
            <span className="brain-icon" aria-hidden="true">
              🧠
            </span>
            <h1 className="brand-title">Quiz Complete</h1>
          </div>

          <div className="result-ring">
            <svg viewBox="0 0 120 120" className="ring-svg">
              <circle className="ring-track" cx="60" cy="60" r="52" />
              <circle
                className="ring-fill"
                cx="60"
                cy="60"
                r="52"
                style={{
                  strokeDasharray: 2 * Math.PI * 52,
                  strokeDashoffset: 2 * Math.PI * 52 * (1 - score / TOTAL),
                }}
              />
            </svg>
            <div className="ring-label">
              <span className="ring-score">{score}</span>
              <span className="ring-total">/ {TOTAL}</span>
            </div>
          </div>

          <p className="result-caption">
            You scored <strong>{pct}%</strong> — nice work exploring HTML, CSS,
            JavaScript &amp; React!
          </p>

          <button className="next-btn" onClick={restart}>
            Try Again <span className="arrow">↻</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-app" style={themeVars}>
      <div className="quiz-card">
        <div className="brand-row">
          <button
            className="icon-btn"
            onClick={() => setShowStats((s) => !s)}
            title="Progress stats"
          >
            📊
          </button>

          <div className="brand-center">
            <span className="brain-icon" aria-hidden="true">
              🧠
            </span>
            <h1 className="brand-title">Quiz App</h1>
          </div>

          <button
            className="icon-btn"
            onClick={() => setShowSettings((s) => !s)}
            title="Settings"
          >
            ⚙️
          </button>
        </div>

        {showStats && (
          <div className="stats-pill">
            Score so far: {score} / {current} {current > 0 ? `correct` : ""}
          </div>
        )}

        {showSettings && (
          <div className="settings-panel">
            <div className="theme-row">
              <span>Theme — {theme.name}</span>
              <div className="theme-swatches">
                {THEMES.map((t, idx) => (
                  <button
                    key={t.id}
                    className={`theme-swatch ${
                      idx === themeIndex ? "active" : ""
                    }`}
                    title={t.name}
                    onClick={() => setThemeIndex(idx)}
                    style={{
                      background: `linear-gradient(135deg, ${t.cyan}, ${t.violet})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="category-tag">{q.category}</div>

        <div className="question-box">
          <p>{q.question}</p>
        </div>

        <div className="options-list">
          {q.options.map((opt, idx) => {
            let stateClass = "";
            if (selected !== null) {
              if (idx === q.answer) stateClass = "correct";
              else if (idx === selected) stateClass = "incorrect";
            }
            return (
              <button
                key={idx}
                className={`option-row ${stateClass}`}
                onClick={() => handleSelect(idx)}
                disabled={selected !== null}
              >
                <span className="option-letter">{letters[idx]}</span>
                <span className="option-text">{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="footer-row">
          <button
            className="back-btn"
            onClick={handleBack}
            disabled={current === 0}
          >
            <span className="arrow">←</span> Back
          </button>

          <div className="footer-meta">
            <button
              className={`bookmark-btn ${bookmarked[current] ? "active" : ""}`}
              onClick={toggleBookmark}
              title="Bookmark question"
            >
              {bookmarked[current] ? "🔖" : "📑"}
            </button>

            <span className="question-count">
              Question <strong>{current + 1}</strong> of {TOTAL}
            </span>
          </div>

          <button
            className="next-btn"
            onClick={handleNext}
            disabled={selected === null}
          >
            {current + 1 === TOTAL ? "Finish" : "Next"}{" "}
            <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
