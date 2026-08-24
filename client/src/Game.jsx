// client/src/components/Game.jsx
import Board from './components/Board';
import './Game.css';

function Game({ gameId, boardState, selectedIndex, selectSquare, yourColor, turn, winner, rematchWaiting, requestRematch, previousBoard }) {
  return (
    <div className='gameDiv'>
      <div className='left'>
        <h2>Game: {gameId}</h2>
        {winner && (
          <div>
            <h2>{winner} wins!</h2>
            {rematchWaiting ? (
              <p>Waiting for opponent...</p>
            ) : (
              <button onClick={requestRematch}>Request Rematch</button>
            )}
          </div>
        )}
        <p>You are: {yourColor} <br /> {turn === yourColor && !winner ? "Your turn" : "Opponent's turn"}</p>
      </div>
      <div className='right'>
        <Board
          boardState={boardState}
          selectedIndex={selectedIndex}
          selectSquare={selectSquare}
          previousBoard={previousBoard}
        />
      </div>
    </div>
  );
}

export default Game;