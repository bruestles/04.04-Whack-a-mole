import { useGame } from "./game/GameContext.js";
import { Instructions } from "./instructions/Instructions.jsx";
import GameBoard from "./game/GameBoard.jsx";

export default function App() {
  const { isPlaying } = useGame();

  return (
    <>
      <h1>Whack-a-mole!</h1>
      <main>{isPlaying ? <GameBoard /> : <Instructions />}</main>
    </>
  );
}

// import { Instructions } from "./Instructions.jsx";

// export default function App() {
//   return (
//     <>
//       <h1>Whack-a-mole!</h1>
//       <main>
//         <Instructions />
//         {/* <GameBoard /> */}
//       </main>
//     </>
//   );
// }
