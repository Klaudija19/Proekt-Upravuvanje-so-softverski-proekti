import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Board from "./Board.jsx";

export default function App() {
  const [difficulty, setDifficulty] = useState(null);
  const navigate = useNavigate();

  // Снимање на денешниот датум во localStorage кога ќе се отвори Game page (mount на App)
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    const stored = JSON.parse(localStorage.getItem("playedDates")) || [];
    if (!stored.includes(today)) {
      const updated = [...stored, today];
      localStorage.setItem("playedDates", JSON.stringify(updated));
    }
    // само еднаш на mount -> празен dependency array
  }, []);

  const handleDifficulty = (level) => {
    setDifficulty(level);
  };

  const handleBack = () => {
    setDifficulty(null);
  };

  // Ако има избрана тежина, прикажи ја таблата (Board)
  if (difficulty) {
    return <Board difficulty={difficulty} onRestart={handleBack} />;
  }

  // Менито
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light text-center">
      <h1 className="mb-4">🎭 Face Matching Game</h1>
      <p className="text-secondary mb-5">Select difficulty to start the game</p>

      <div className="d-flex gap-3">
        <button
          className="btn btn-success btn-lg"
          onClick={() => handleDifficulty("easy")}
        >
          Easy
        </button>
        <button
          className="btn btn-warning btn-lg"
          onClick={() => handleDifficulty("medium")}
        >
          Medium
        </button>
        <button
          className="btn btn-danger btn-lg"
          onClick={() => handleDifficulty("hard")}
        >
          Hard
        </button>
      </div>
      
      <button
        className="btn btn-outline-secondary btn-lg mt-4"
        onClick={() => navigate("/")}
      >
        🏠 Back to Home
      </button>
    </div>
  );
}







