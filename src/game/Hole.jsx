import { useGame } from "./GameContext.js";

export default function Hole({ hasMole }) {
  const { whackMole, timeLeft } = useGame();
  const isClickable = hasMole && timeLeft > 0;

  return (
    <li
      className={`hole ${hasMole ? "mole" : ""}`}
      onClick={isClickable ? whackMole : undefined}
    />
  );
}
