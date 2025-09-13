import React, { useEffect, useState } from "react";
import "../App.css";

/*
 SurprisePage.jsx
 Props:
  - onMemories(): function called when user clicks Memories after the sequence
*/

export default function SurprisePage({ onMemories }) {
  const [cakeDropped, setCakeDropped] = useState(false);
  const [candlesOn, setCandlesOn] = useState(false);
  const [blowing, setBlowing] = useState(false);
  const [blown, setBlown] = useState(false);
  const [cut, setCut] = useState(false);
  const [showLove, setShowLove] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [showMemoriesBtn, setShowMemoriesBtn] = useState(false);

  // initial drop & candle sequence
  useEffect(() => {
    const t1 = setTimeout(() => setCakeDropped(true), 400); // drop cake
    const t2 = setTimeout(() => setCandlesOn(true), 1100); // show candles
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // handler for Blow button
  const handleBlow = () => {
    if (blowing || blown) return;
    setBlowing(true);
    // show puff immediately (CSS shows puff when .blowing is true)
    // after 2s, extinguish flames and continue sequence
    setTimeout(() => {
      setBlowing(false);
      setBlown(true);       // flames off
      setCut(true);         // cut cake (slice out)
      setConfetti(true);    // confetti burst
      // show "I LOVE YOU" shortly after
      setTimeout(() => {
        setShowLove(true);
        // fade confetti out
        setTimeout(() => setConfetti(false), 2200);
        // show Memories button after love
        setTimeout(() => setShowMemoriesBtn(true), 900);
      }, 600);
    }, 2000);
  };

  return (
    <div className="page surprise-page">
      <div className="surprise-stage">
        <div className={`cake-wrap ${cakeDropped ? "dropped" : ""} ${cut ? "cut" : ""}`}>
          {/* SVG cake */}
          <svg
            className="svg-cake"
            viewBox="0 0 400 300"
            width="420"
            height="320"
            role="img"
            aria-label="birthday cake"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* plate */}
            <ellipse cx="200" cy="260" rx="150" ry="18" fill="#fff0f6" opacity="0.95" />

            {/* bottom layer */}
            <g className="cake-layer layer-bottom">
              <rect x="80" y="140" rx="18" ry="18" width="240" height="110" fill="#ffd7ec" />
              <rect x="80" y="140" rx="18" ry="18" width="240" height="18" fill="#ff9fcf" opacity="0.22" />
            </g>

            {/* top layer */}
            <g className="cake-layer layer-top">
              <rect x="110" y="90" rx="14" ry="14" width="180" height="80" fill="#ff5da4" />
              <g className="icing">
                <path d="M110 100 q30 18 40 0 t40 0 t40 0 t40 0" fill="#fff6fb" opacity="0.95" />
              </g>
            </g>

            {/* candles group - three candles */}
            <g className={`candles ${candlesOn ? "visible" : ""}`} transform="translate(0,0)">
              {/* candle 1 */}
              <g transform="translate(160,60)" className="candle">
                <rect x="-6" y="18" width="12" height="36" rx="2" fill="#fff" stroke="#ffe6ee" />
                <rect x="-6" y="10" width="12" height="8" rx="1.5" fill="#ffd4e8" />
                {/* flame - hide when blown */}
                <g className={`flame-wrap ${blown ? "out" : ""}`}>
                  <circle cx="0" cy="6" r="6" className="flame" />
                  <path className="smoke" d="M-2 2 q6 -8 10 0" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="0.8" opacity="0" />
                </g>
              </g>

              {/* candle 2 */}
              <g transform="translate(200,60)" className="candle">
                <rect x="-6" y="18" width="12" height="36" rx="2" fill="#fff" stroke="#ffe6ee" />
                <rect x="-6" y="10" width="12" height="8" rx="1.5" fill="#ffd4e8" />
                <g className={`flame-wrap ${blown ? "out" : ""}`}>
                  <circle cx="0" cy="6" r="6" className="flame" />
                  <path className="smoke" d="M-2 2 q6 -8 10 0" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="0.8" opacity="0" />
                </g>
              </g>

              {/* candle 3 */}
              <g transform="translate(240,60)" className="candle">
                <rect x="-6" y="18" width="12" height="36" rx="2" fill="#fff" stroke="#ffe6ee" />
                <rect x="-6" y="10" width="12" height="8" rx="1.5" fill="#ffd4e8" />
                <g className={`flame-wrap ${blown ? "out" : ""}`}>
                  <circle cx="0" cy="6" r="6" className="flame" />
                  <path className="smoke" d="M-2 2 q6 -8 10 0" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="0.8" opacity="0" />
                </g>
              </g>
            </g>

            {/* small hearts/decoration */}
            <g className="hearts">
              <path d="M180 130 q6 -12 18 0 q12 -12 18 0 q6 12 -18 34 q-24 -22 -18 -34z" fill="#ff2f86" opacity="0.95" />
            </g>

            {/* slice piece (will slide out when cut) */}
            <g className={`slice ${cut ? "slice-out" : ""}`} transform="translate(0,0)">
              <path d="M280 160 l40 10 l-10 40 l-40 -10 z" fill="#ffd7ec" stroke="#ff9fcf" opacity="0.98" />
            </g>
          </svg>

          {/* puff / blow visual (visible during blowing) */}
          <div className={`puff ${blowing ? "show" : ""}`} aria-hidden>
            <span className="puff-circle p1" />
            <span className="puff-circle p2" />
            <span className="puff-circle p3" />
          </div>
        </div>

        {/* confetti */}
        {confetti && (
          <div className="confetti-layer" aria-hidden="true">
            {Array.from({ length: 26 }).map((_, i) => (
              <span key={i} className={`confetti c${(i % 6) + 1}`} />
            ))}
          </div>
        )}

        {/* Blow button (visible when candlesOn and not yet blown) */}
        <div className="surprise-controls">
          {!blown ? (
            <button className={`btn primary blow-btn ${blowing ? "blowing" : ""}`} onClick={handleBlow} disabled={blowing}>
              {blowing ? "Blowing..." : "Blow 🎈"}
            </button>
          ) : null}

          {/* Memories button appears after everything */}
          {showMemoriesBtn && (
            <button
              className="btn secondary memories-after"
              onClick={() => {
                if (typeof onMemories === "function") onMemories();
              }}
            >
              Memories 📸
            </button>
          )}
        </div>

        {/* Love text */}
        {showLove && (
          <div className="love-wrap">
            <h1 className="love-text big">I LOVE YOU 💖</h1>
            <p className="love-sub">Every day with you is my favorite day.</p>
          </div>
        )}
      </div>
    </div>
  );
}
