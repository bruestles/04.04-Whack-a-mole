// Split this into two files: GameContext.jsx and GameProvider.jsx. The GameContext.jsx file should contain the createContext and useGame hook, while the GameProvider.jsx file should contain the GameProvider component.
//   because of the squiggly underline under useGame()

import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export default function GameProvider({ children }) {
  const [highScores, setHighScores] = useState([]);

  const addHighScore = (score) => {
    setHighScores((prevScores) => [...prevScores, score]);
  };

  return (
    <GameContext.Provider value={{ highScores, addHighScore }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}

// export { GameContext, GameProvider };
