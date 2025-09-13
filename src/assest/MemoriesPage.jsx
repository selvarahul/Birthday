import React, { useState, useEffect } from "react";
import "../App.css";

const images = [
  "./"
];

export default function MemoriesPage({ back }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % images.length), 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="memories-page">
      <img src={images[index]} alt="Memory" className="memory-img" />
      <button onClick={back} className="back-btn">⬅ Back</button>
    </div>
  );
}
