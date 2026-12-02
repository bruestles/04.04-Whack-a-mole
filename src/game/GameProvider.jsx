import { useState, useEffect, useRef } from "react";
import { GameContext } from "./GameContext.js";

const NUM_HOLES = 9;
const GAME_DURATION = 15;

export default function GameProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScores, setHighScores] = useState([]);
  const [moleHole, setMoleHole] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);

  const timerRef = useRef(null);

  // Picks a random hole different from the current hole
  const getRandomHole = (currentHole) => {
    let nextHole = Math.floor(Math.random() * NUM_HOLES);
    while (nextHole === currentHole) {
      nextHole = Math.floor(Math.random() * NUM_HOLES);
    }
    return nextHole;
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setMoleHole((prevHole) => getRandomHole(prevHole));
    setIsPlaying(true);
  };

  const whackMole = () => {
    if (timeLeft <= 0) return;
    setScore((prevScore) => prevScore + 1);
    setMoleHole((prevHole) => getRandomHole(prevHole));
  };

  const restartGame = () => {
    clearInterval(timerRef.current);
    setHighScores((prevScores) => [...prevScores, score]);
    setIsPlaying(false); // Go back to Instructions
  };

  useEffect(() => {
    if (!isPlaying) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isPlaying]);

  // Stop the timer when it hits 0
  useEffect(() => {
    if (timeLeft <= 0) {
      clearInterval(timerRef.current);
    }
  }, [timeLeft]);

  return (
    <GameContext.Provider
      value={{
        numHoles: NUM_HOLES,
        moleHole,
        whackMole,
        isPlaying,
        score,
        // setScore,
        highScores,
        startGame,
        restartGame,
        timeLeft,
        // setTimeLeft,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

// import { useState } from "react";
// import { GameContext } from "./GameContext";

// export default function GameProvider({ children }) {
//   const [highScores, setHighScores] = useState([]);

//   const addHighScore = (score) => {
//     setHighScores((prevScores) => [...prevScores, score]);
//   };

//   return (
//     <GameContext.Provider value={{ highScores, addHighScore }}>
//       {children}
//     </GameContext.Provider>
//   );
// }
