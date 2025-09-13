import React, { useState, useEffect } from "react";
import "../App.css";

export default function DateIntro({ onDone, startFrom = 10 }) {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(startFrom);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (!started) return;

    setAnimating(true);
    const t = setInterval(() => {
      setCount((c) => {
        if (c <= 1) {
          clearInterval(t);
          setAnimating(false);
          setTimeout(() => {
            if (typeof onDone === "function") onDone();
          }, 800);
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(t);
  }, [started, onDone]);

  return (
    <div className="page intro-page">
      <div className="card intro-card glass">
        <h1 className="intro-title">✨ Ready for your Surprise? ✨</h1>
        <p className="intro-sub">
          A magical moment is waiting... <br />
          Click <span className="highlight">Ready</span> and let’s count down together 💖
        </p>

        <div className="intro-center">
          {!started ? (
            <>
              <div className="heart-pulse" aria-hidden>
                💕
              </div>
              <button
                className="btn primary ready-btn heartbeat"
                onClick={() => {
                  setStarted(true);
                  setCount(startFrom);
                }}
              >
                Ready
              </button>
              <div className="hint">Press Ready and the countdown begins</div>
            </>
          ) : (
            <>
              <div className={`count-circle ${animating ? "pulse" : ""}`}>
                <div className="count-number">{count > 0 ? count : "💝"}</div>
              </div>
              <div className="count-sub">
                {count > 0 ? "Counting down to love..." : "Here we go!"}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
