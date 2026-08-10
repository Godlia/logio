// client/src/components/Game.jsx
import Board from './components/Board';

function Game({ gameId, boardState, selectedIndex, selectSquare, yourColor, turn }) {
  return (
    <div style={{ height: "100vh" }}>
      <h2>Game: {gameId}</h2>
      <p>You are: {yourColor}</p>
      <p>{turn === yourColor ? "Your turn" : "Opponent's turn"}</p>
      <Board
        boardState={boardState}
        selectedIndex={selectedIndex}
        selectSquare={selectSquare}
      />
    </div>
  );
}

export default Game;