// client/src/components/Lobby.jsx
import { useState, useEffect } from 'react';


function Lobby({ onCreateGame, onJoinGame }) {
    const [inputId, setInputId] = useState('');
    return (
        <div>
            <h2>Lobby</h2>
            <button onClick={onCreateGame}>Create Game</button>
            <input
                value={inputId}
                onChange={(e) => setInputId(e.target.value)}
                placeholder="Game ID"
            />
            <button onClick={() => onJoinGame(inputId)}>Join Game</button>
        </div>
    );
}

export default Lobby;