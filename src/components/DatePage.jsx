import React, { useState, useRef, useEffect } from "react";
import "../App.css";

export default function DatePage({ next }) {
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef(null);

  const formatDateNice = (d) => {
    if (!d) return "—";
    try {
      const dt = new Date(d);
      const options = { year: "numeric", month: "long", day: "numeric" };
      return dt.toLocaleDateString(undefined, options);
    } catch {
      return d;
    }
  };

  // extract day number (1..31) to display big
  const dayNumber = (() => {
    try {
      if (!date) return "";
      const dt = new Date(date);
      return String(dt.getDate());
    } catch {
      return "";
    }
  })();

  // start explosion animation and navigate after duration
  const handleNext = () => {
    if (!date || submitted) return;
    setSubmitted(true);

    // animation length must match CSS -- update here if CSS changes
    const ANIM_MS = 1800;
    setTimeout(() => {
      if (typeof next === "function") next(date);
    }, ANIM_MS);
  };

  // small accessibility: allow Enter key on date input to submit
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Enter" && date && !submitted) handleNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [date, submitted]); // rebind when date changes

  return (
    <div className="page date-page">
      <div className="card date-card glass">
        <div className="date-top">
          <h1 className="date-title">💖 Enter Your Special Date 💖</h1>
          <p className="date-sub">Choose the day we'll celebrate — make it unforgettable ✨</p>
        </div>

        <div className="date-center">
          <div className="date-input-wrap">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="date-input-styled"
              aria-label="Select special date"
              disabled={submitted}
            />
          </div>

          <div className="selected-preview">
            <div className="preview-label">Selected:</div>
            <div className="preview-value">{formatDateNice(date)}</div>
          </div>

          <div className="date-controls">
            <button
              className="btn primary next-btn-styled"
              onClick={handleNext}
              disabled={!date || submitted}
              aria-disabled={!date || submitted}
            >
              {date ? "Next ➜" : "Pick a date"}
            </button>
          </div>

          <div className="date-hint">Tip: You can change this later if needed 💐</div>
        </div>
      </div>

      {/* Fullscreen celebratory overlay when submitted */}
      {submitted && (
        <div className="explode-overlay" ref={overlayRef} aria-hidden>
          {/* confetti pieces */}
          <div className="confetti-explosion" aria-hidden>
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className={`confetti-piece c${(i % 6) + 1}`} />
            ))}
          </div>

          {/* floating hearts */}
          <div className="hearts-explosion" aria-hidden>
            <span className="heart h1">💖</span>
            <span className="heart h2">💗</span>
            <span className="heart h3">💕</span>
            <span className="heart h4">💘</span>
            <span className="heart h5">💞</span>
          </div>

          {/* Big expanding number - each char staggered */}
          <div className="big-number-wrap">
            <div className="big-number" role="img" aria-label={`Day ${dayNumber}`}>
              {dayNumber.split("").map((ch, idx) => (
                <span key={idx} style={{ ["--i"]: idx }} className="big-digit">
                  {ch}
                </span>
              ))}
            </div>

            <div className="big-sub">celebration</div>
          </div>
        </div>
      )}
    </div>
  );
}
