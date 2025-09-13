import React, { useEffect, useRef, useState } from "react";
import "../App.css";

/*
  MemoriesPage.jsx (updated)
  - Play/Pause now correctly pauses:
    * auto-advance timer,
    * CSS animations (Ken Burns + floating hearts).
  - If slideshow was finished and user clicks Play, it restarts auto-advance.
  - Keeps the public/assest -> bundle fallback behavior as before.
*/

const PUBLIC_BASE = process.env.PUBLIC_URL || "";

// Put your exact public filenames here (case-sensitive)
const FILES = [
  "IMG_0690.JPG",
  // add other filenames here...
];

const PUBLIC_URLS = FILES.map((f) => `${PUBLIC_BASE}/assest/${f}`);

const COMMENTS = [
  "Life without you is like eyes without light — everything feels dark.",
  "You are my sunrise, my shelter, my forever home.",
  "Every memory with you becomes my favorite story.",
  "I love you beyond words — forever and always."
];

function Placeholder({ label }) {
  return (
    <div className="mem-placeholder big" style={{ textAlign: "center" }}>
      <svg width="84" height="84" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 7a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" stroke="#ff6aa3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 14l3-4 4 6" stroke="#ff6aa3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div style={{ marginTop: 12, fontSize: 16, color: "#b30059" }}>Image missing</div>
      <div style={{ fontSize: 12, marginTop: 6, color: "#7a4a5a", wordBreak: "break-all" }}>{label}</div>
    </div>
  );
}

export default function MemoriesPage({ back }) {
  const [sources, setSources] = useState([]); // {src, status}
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentIndex, setCommentIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [bigLove, setBigLove] = useState(false);

  const timerRef = useRef(null);
  const PER_IMAGE_MS = 2500;

  // Try public images, fall back to bundle if public images fail
  useEffect(() => {
    if (!PUBLIC_URLS.length) {
      tryBundleFallback();
      return;
    }

    const initial = PUBLIC_URLS.map((u) => ({ src: u, status: "pending" }));
    setSources(initial);

    let remaining = PUBLIC_URLS.length;
    let anyError = false;

    PUBLIC_URLS.forEach((url, i) => {
      const img = new Image();
      img.onload = () => {
        setSources((prev) => {
          const copy = [...prev];
          copy[i] = { src: url, status: "ok" };
          return copy;
        });
        remaining -= 1;
        if (remaining === 0 && anyError) tryBundleFallback();
      };
      img.onerror = () => {
        console.warn(`[Memories] public image failed: ${url}`);
        anyError = true;
        remaining -= 1;
        setSources((prev) => {
          const copy = [...prev];
          copy[i] = { src: null, status: "error" };
          return copy;
        });
        if (remaining === 0) tryBundleFallback();
      };
      img.src = url;
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // slideshow auto-advance: only runs when playing && not finished
  useEffect(() => {
    if (!sources.length) return;
    if (!playing) {
      clearTimeout(timerRef.current);
      return;
    }
    if (finished) {
      clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      setIndex((i) => {
        const next = i + 1;
        if (next >= sources.length) {
          setFinished(true);
          setPlaying(false);
          // show comments after a short pause
          setTimeout(() => {
            setShowComments(true);
            setCommentIndex(0);
          }, 700);
          return i;
        }
        return next;
      });
    }, PER_IMAGE_MS);

    return () => clearTimeout(timerRef.current);
  }, [index, playing, finished, sources]);

  // typewriter comments
  useEffect(() => {
    if (!showComments) return;
    if (commentIndex >= COMMENTS.length) {
      setTimeout(() => setBigLove(true), 400);
      return;
    }
    const comment = COMMENTS[commentIndex];
    setTyped("");
    let ci = 0;
    const charMs = Math.max(10, Math.floor(1200 / Math.max(1, comment.length)));
    const t = setInterval(() => {
      ci += 1;
      setTyped(comment.slice(0, ci));
      if (ci >= comment.length) {
        clearInterval(t);
        setTimeout(() => setCommentIndex((c) => c + 1), 900);
      }
    }, charMs);
    return () => clearInterval(t);
  }, [commentIndex, showComments]);

  // toggle play/pause handler (ensures pause pauses animations & timers; play restarts if finished)
  const togglePlay = () => {
    if (playing) {
      // pause
      setPlaying(false);
      clearTimeout(timerRef.current);
    } else {
      // play/resume
      if (finished) {
        // if it had finished, restart slideshow sequence
        setFinished(false);
        setShowComments(false);
        setCommentIndex(0);
        setBigLove(false);
      }
      setPlaying(true);
    }
  };

  const handlePrev = () => { setIndex((i) => Math.max(0, i - 1)); setPlaying(false); };
  const handleNext = () => { setIndex((i) => Math.min((sources.length || 1) - 1, i + 1)); setPlaying(false); };
  const handleReplay = () => {
    setFinished(false);
    setShowComments(false);
    setBigLove(false);
    setIndex(0);
    setPlaying(true);
    setCommentIndex(0);
    setTyped("");
  };

  // bundle fallback using require.context (if public images missing)
  function tryBundleFallback() {
    try {
      const req = require.context("../assest", false, /\.(png|jpe?g|gif|webp|svg|JPG|JPEG)$/);
      const keys = req.keys();
      if (!keys || keys.length === 0) {
        console.warn("[Memories] no images found in src/assest/ for fallback.");
        return;
      }
      const bundled = keys.map((k) => {
        const mod = req(k);
        const src = mod.default || mod;
        return { src, status: "ok" };
      });
      setSources(bundled);
      setIndex(0);
      setPlaying(true);
      setFinished(false);
      console.info(`[Memories] loaded ${bundled.length} images from src/assest/ (bundle fallback).`);
    } catch (err) {
      console.warn("[Memories] bundle fallback failed or src/assest missing:", err && err.message);
    }
  }

  const cur = sources[index] || {};

  return (
    <div className="page memories-page">
      <div className="card memories-card glass">
        <h2 className="title-small">Sweet Memories</h2>

        <div className="memory-stage">
          {cur.status === "ok" ? (
            <img
              key={cur.src + index}
              src={cur.src}
              alt={`memory-${index}`}
              className={`memory-img memory-animate kenburns ${playing ? "" : "paused"}`}
              draggable="false"
              onError={(e) => {
                console.warn("[Memories] runtime image error", e?.target?.src);
                setSources((prev) => {
                  const copy = [...prev];
                  copy[index] = { ...copy[index], src: null, status: "error" };
                  return copy;
                });
              }}
            />
          ) : cur.status === "error" ? (
            <Placeholder label={cur.src || "missing"} />
          ) : (
            <div className="mem-loading">Loading…</div>
          )}

          {/* floating hearts — paused when playing === false */}
          {!showComments && (
            <div className={`mem-floating-hearts ${playing ? "" : "paused"}`} aria-hidden>
              <span className="mh mh1">💞</span>
              <span className="mh mh2">💕</span>
              <span className="mh mh3">💗</span>
            </div>
          )}
        </div>

        {/* controls */}
        <div className="mem-controls">
          <button className="btn pink" onClick={togglePlay} aria-pressed={playing}>
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>

          <button className="btn outline" onClick={handlePrev} disabled={index === 0}>◀ Prev</button>

          <div className="mem-index">{sources.length ? index + 1 : 0} / {sources.length}</div>

          <button className="btn outline" onClick={handleNext} disabled={index === (sources.length - 1) || finished}>Next ▶</button>

          <button
            className="btn gradient"
            onClick={() => {
              setFinished(true);
              setPlaying(false);
              setShowComments(true);
              setCommentIndex(0);
            }}
          >
            💌 End & Comments
          </button>
        </div>

        {/* thumbnails */}
        <div className="mem-thumb-row">
          {sources.map((s, i) => (
            <div
              key={i}
              className={`thumb ${i === index ? "active" : ""} ${s.status === "error" ? "err" : ""}`}
              onClick={() => { setIndex(i); setPlaying(false); }}
            >
              {s.src ? <img src={s.src} alt={`thumb-${i}`} /> : <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',color:'#b30059'}}>—</div>}
            </div>
          ))}
        </div>

        {/* comments & end controls */}
        {showComments && (
          <div className="mem-comments">
            <div className="comments-box">
              <p className="comment-typed">{typed}<span className="caret">▌</span></p>
            </div>

            <div className="mem-end-controls">
              <button className="btn gradient" onClick={handleReplay}>🔄 Replay 💞</button>
              <button className="btn pink" onClick={() => back && back()}>⬅ Back</button>
            </div>
          </div>
        )}

        {/* big love animation after comments end */}
        {bigLove && (
          <div className="big-love-wrap" aria-hidden>
            <div className="big-love-card">
              <h1 className="big-love-text">I LOVE YOU 💖</h1>
              <p className="big-love-sub">You are my light, my world, my everything.</p>
            </div>
            <div className="big-love-hearts">
              {Array.from({ length: 18 }).map((_, i) => <span key={i} className={`bl-heart h${(i%6)+1}`}>💘</span>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
