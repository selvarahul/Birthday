import React, { useEffect, useMemo, useState } from "react";
import "../App.css";

/*
 NotesPage.jsx
 - Props: supports nextMemories / nextSurprise (keeps compatibility)
          also supports onMemories / onSurprise (alternate names)
 - Total runtime: 10 seconds (fast) split evenly across notes
 - Typewriter effect per note
 - Floating hearts + soft blurred blobs in background
*/

const NOTES = [
  "🌸 My love, you are the most precious part of my life...",
  "💖 Every moment with you becomes my favorite memory...",
  "✨ You make ordinary days feel like magic — today I celebrate you.",
  "🎁 Thank you for your warmth, your laughter, and your beautiful heart."
];

export default function NotesPage(props) {
  // accept either prop names
  const nextMemories = props.nextMemories || props.onMemories;
  const nextSurprise = props.nextSurprise || props.onSurprise;

  const TOTAL_SECONDS = 10; // total time across all notes
  const perNoteMs = useMemo(() => (TOTAL_SECONDS * 1000) / NOTES.length, []);

  const [index, setIndex] = useState(0);
  const [showButtons, setShowButtons] = useState(false);

  // typewriter state
  const [typed, setTyped] = useState("");
  useEffect(() => {
    setTyped("");
    const note = NOTES[index] || "";
    const charInterval = Math.max(8, Math.floor(perNoteMs / Math.max(1, note.length)));
    let ci = 0;
    const t = setInterval(() => {
      ci += 1;
      setTyped(note.slice(0, ci));
      if (ci >= note.length) clearInterval(t);
    }, charInterval);

    return () => clearInterval(t);
  }, [index, perNoteMs]);

  // advance through notes and reveal buttons at end
  useEffect(() => {
    const noteTimer = setTimeout(() => {
      setIndex((i) => (i + 1 < NOTES.length ? i + 1 : i));
    }, perNoteMs);

    // reveal buttons when full duration passed
    const revealTimer = setTimeout(() => setShowButtons(true), TOTAL_SECONDS * 1000);

    return () => {
      clearTimeout(noteTimer);
      clearTimeout(revealTimer);
    };
  }, [index, perNoteMs]);

  // small "sparkle" hearts positions (only visual)
  const hearts = useMemo(() => Array.from({ length: 8 }).map((_, i) => i), []);

  // progress percent
  const progress = Math.min(100, (((index + 1) / NOTES.length) * 100));

  return (
    <div className="page notes-page-outer">
      {/* soft decorative blobs */}
      <div className="bg-blobs" aria-hidden>
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>

      {/* floating hearts */}
      <div className="float-hearts" aria-hidden>
        {hearts.map((h) => (
          <span key={h} className={`float-heart fh${(h % 5) + 1}`}>💞</span>
        ))}
      </div>

      <div className="card notes-card-glass">
        <div className="notes-header">
          <h2 className="notes-title">A few things I want to say to you...</h2>
          <p className="notes-sub">Let me whisper them one by one ♥</p>
        </div>

        <div className="notes-body">
          <div className="note-bubble">
            <p className="note-typed">{typed}<span className="caret">▌</span></p>
          </div>

          <div className="notes-progress">
            <div className="notes-progress-bar" style={{ width: `${progress}%` }} />
          </div>

          {!showButtons ? (
            <div className="notes-wait">Listening to my heart... 💌</div>
          ) : (
            <div className="notes-actions">
              <button className="btn outline memories-btn-animated" onClick={() => nextMemories && nextMemories()}>
                Memories 📸
              </button>
              <button className="btn primary surprise-btn-animated" onClick={() => nextSurprise && nextSurprise()}>
                Surprise 🎂
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
