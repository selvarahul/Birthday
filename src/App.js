// src/App.jsx
import React, { useState } from "react";
import DateIntro from "./components/DateIntro.jsx";
import DatePage from "./components/DatePage.jsx";
import NotesPage from "./components/NotesPage.jsx";
import MemoriesPage from "./components/MemoriesPage.jsx";
import SurprisePage from "./components/SurprisePage.jsx";
import "./App.css";

export default function App() {
  // page can be: "intro" | "date" | "notes" | "memories" | "surprise"
  const [page, setPage] = useState("intro");
  const [specialDate, setSpecialDate] = useState(""); // store selected date

  return (
    <div className="app">
      {page === "intro" && (
        <DateIntro
          startFrom={10}
          onDone={() => setPage("date")}
        />
      )}

      {page === "date" && (
        <DatePage
          next={(date) => {
            // store the selected date and move to notes
            setSpecialDate(date || "");
            setPage("notes");
          }}
        />
      )}

      {page === "notes" && (
        // NotesPage in our versions supports prop names nextMemories / nextSurprise or onMemories / onSurprise
        <NotesPage
          nextMemories={() => setPage("memories")}
          nextSurprise={() => setPage("surprise")}
          // provide specialDate if your NotesPage wants to display it
          specialDate={specialDate}
        />
      )}

      {page === "memories" && (
        <MemoriesPage
          back={() => setPage("notes")}
        />
      )}

      {page === "surprise" && (
        <SurprisePage
          // when SurprisePage finishes it shows a Memories button that will call this prop
          onMemories={() => setPage("memories")}
        />
      )}
    </div>
  );
}
