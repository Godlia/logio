// client/src/components/Game.jsx
import ColorPicker from './components/ColorPicker';
import Board from './components/Board';

function Game({ gameId, bgColor, changeColor, boardState, selectedIndex, selectSquare }) {
  return (
    <div style={{ height: "100vh" }}>
      <h2>Game: {gameId}</h2>
      <Board
        bgColor={bgColor}
        boardState={boardState}
        selectedIndex={selectedIndex}
        selectSquare={selectSquare}
      />
    </div>
  );
}

export default Game;