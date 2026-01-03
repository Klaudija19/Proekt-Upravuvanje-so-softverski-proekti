import React from "react";

export default function Card({ img, flipped, onClick, size = 100 }) {
  return (
    <div className="flip-card" style={{ width: `${size}px`, height: `${size}px` }} onClick={onClick}>
      <div className={`flip-card-inner ${flipped ? "flipped" : ""}`}>
        <div className="flip-card-front">
          <span style={{ fontSize: size > 90 ? "2rem" : "1.5rem", color: "#555" }}>?</span>
        </div>
        <div className="flip-card-back">
          <img src={img} alt="card" style={{ width: "90%", height: "90%", objectFit: "contain" }} />
        </div>
      </div>
    </div>
  );
}
