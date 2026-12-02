import { useGame } from "../game/GameContext.js";

import "./Instructions.css";

export function Instructions() {
  const { highScores, startGame } = useGame();
  return (
    <section>
      <h2>Instructions</h2>
      <p>Welcome to My First React App!</p>
      <p>Click on the moles to whack them.</p>
      <p>See how many you can whack in 15 seconds.</p>
      <button onClick={startGame}>Start Game</button>
      <h2>High Scores</h2>
      {highScores.length > 0 ? (
        <ol>
          {highScores.map((score, index) => (
            <li key={index}>{score}</li>
          ))}
        </ol>
      ) : (
        <p>No scores yet!</p>
      )}
    </section>
  );
}
