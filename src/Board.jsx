import React, { useState, useEffect } from "react";
import Card from "./Card.jsx";

export default function Board({ difficulty, onRestart }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [time, setTime] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // 👉 пресметка на поени (време, обиди, тежина)
  const calculateScore = () => {
    const pairs = getCardCount() / 2;
    const multiplier =
      difficulty === "hard" ? 2 : difficulty === "medium" ? 1.5 : 1;
    const base = 1000 * multiplier;
    const timePenalty = time * 4 * multiplier;
    const attemptsOverIdeal = Math.max(0, attempts - pairs);
    const attemptsPenalty = attemptsOverIdeal * 12 * multiplier;
    const raw = base - timePenalty - attemptsPenalty;
    return Math.max(0, Math.round(raw));
  };

  // 👉 броеви на карти според тежина
  const getCardCount = () => {
    switch (difficulty) {
      case "easy":
        return 4;
      case "medium":
        return 8;
      case "hard":
        return 12;
      default:
        return 4;
    }
  };

  // 👉 вчитување на слики и креирање на парови
  useEffect(() => {
    const total = getCardCount();

    // автоматски ги вчитува сите .png слики од assets/cards
    const images = import.meta.glob("./assets/cards/*.png", { eager: true });
    const paths = Object.values(images).map((img) => img.default);
    const selected = paths.slice(0, total / 2);

    const temp = [];
    selected.forEach((path, i) => {
      temp.push({ id: i + "a", img: path, value: i });
      temp.push({ id: i + "b", img: path, value: i });
    });

    const shuffled = temp.sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, [difficulty]);

  // 👉 тајмер
  useEffect(() => {
    let timer;
    if (!gameOver) timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [gameOver]);

  // 👉 window resize handler
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 👉 проверка на парови
  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].value === cards[second].value) {
        setMatched([...matched, cards[first].value]);
      }
      setTimeout(() => setFlipped([]), 800);
      setAttempts((a) => a + 1);
    }
  }, [flipped]);

  // 👉 проверка дали играта е готова
  useEffect(() => {
    if (matched.length === getCardCount() / 2) setGameOver(true);
  }, [matched]);

  // 👉 кликање карти
  const handleFlip = (index) => {
    // ignore if already two flipped, same index clicked, or card already matched
    if (
      flipped.length >= 2 ||
      flipped.includes(index) ||
      matched.includes(cards[index]?.value)
    ) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  // 👉 број колони и големина според тежина
  const getLayout = () => {
    const isMobile = windowWidth <= 768;
    const isSmallMobile = windowWidth <= 480;
    
    if (isSmallMobile) {
      // Very small screens - smaller cards and adjusted layout
      switch (difficulty) {
        case "easy":
          return { columns: "repeat(2, 1fr)", size: 70, gap: "8px" };
        case "medium":
          return { columns: "repeat(4, 1fr)", size: 65, gap: "6px" };
        case "hard":
          return { columns: "repeat(4, 1fr)", size: 60, gap: "5px" };
        default:
          return { columns: "repeat(2, 1fr)", size: 70, gap: "8px" };
      }
    } else if (isMobile) {
      // Mobile screens - responsive sizing
      switch (difficulty) {
        case "easy":
          return { columns: "repeat(2, 1fr)", size: 90, gap: "12px" };
        case "medium":
          return { columns: "repeat(4, 1fr)", size: 80, gap: "10px" };
        case "hard":
          return { columns: "repeat(4, 1fr)", size: 75, gap: "8px" };
        default:
          return { columns: "repeat(2, 1fr)", size: 90, gap: "12px" };
      }
    } else {
      // Desktop screens - original sizing
      switch (difficulty) {
        case "easy":
          return { columns: "repeat(2, 150px)", size: 140, gap: "18px" };
        case "medium":
          return { columns: "repeat(4, 120px)", size: 110, gap: "15px" };
        case "hard":
          return { columns: "repeat(4, 100px)", size: 100, gap: "12px" };
        default:
          return { columns: "repeat(2, 150px)", size: 140, gap: "18px" };
      }
    }
  };

  // 👉 ако е завршена играта
  if (gameOver) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light text-center">
        <h2 className="mb-3 text-success">🎉 You Win!</h2>
        <p className="mb-3 text-muted">Great memory skills!</p>
        <p className="mb-4">
          <span className="badge bg-primary me-2">Time: {time}s</span>
          <span className="badge bg-secondary">Attempts: {attempts}</span>
        </p>
        <p className="mb-4">
          <span className="badge bg-success">Score: {calculateScore()}</span>
        </p>
        <button className="btn btn-primary" onClick={onRestart}>
          Back to Menu
        </button>
      </div>
    );
  }

  // 👉 ако сè уште се игра
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h2 className="mb-3 text-capitalize">{difficulty} mode</h2>
      <p className="text-secondary mb-3">
        Time: {time}s | Attempts: {attempts}
      </p>

      <div
        className="d-grid"
        style={{
          gridTemplateColumns: getLayout().columns,
          gap: getLayout().gap,
          maxWidth: "100%",
          padding: "0 16px",
          justifyContent: "center",
        }}
      >
        {cards.map((card, index) => (
          <Card
            key={card.id}
            img={card.img}
            flipped={flipped.includes(index) || matched.includes(card.value)}
            onClick={() => handleFlip(index)}
            size={getLayout().size}
          />
        ))}
      </div>

      <button className="btn btn-outline-secondary mt-4" onClick={onRestart}>
        Back to Menu
      </button>
    </div>
  );
}
