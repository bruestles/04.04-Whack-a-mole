import { useGame } from "./GameContext.js";
import Hole from "./Hole.jsx";

export default function GameBoard() {
  const { numHoles, score, timeLeft, moleHole, restartGame } = useGame();

  // Create a fresh array of holes [0, 1, ..., numHoles - 1] without mutating state
  const holes = Array.from({ length: numHoles }, (_, index) => index);

  return (
    <section className="game-board">
      <header className="scoreboard">
        <p>Score: {score}</p>
        <p>Time Left: {timeLeft}s</p>
        <button onClick={restartGame}>Restart</button>
      </header>

      {timeLeft === 0 && (
        <p>Time&apos;s up! Click Restart to save your score.</p>
      )}

      <ul className="holes-grid">
        {holes.map((holeIndex) => (
          <Hole key={holeIndex} hasMole={holeIndex === moleHole} />
        ))}
      </ul>
    </section>
  );
}
