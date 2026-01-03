import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light text-center">
      <h1 className="mb-4">🎯 Welcome to Face Matching Game</h1>
      <p className="text-secondary mb-5">
        Train your memory and have fun!
      </p>

      <div className="d-flex flex-column gap-3">
        <button
          className="btn btn-primary btn-lg"
          onClick={() => navigate("/game")}
        >
          ▶️ Start Game
        </button>

        <button
          className="btn btn-outline-secondary btn-lg"
          onClick={() => navigate("/calendar")}
        >
          🗓️ View Calendar
        </button>
      </div>
    </div>
  );
}
