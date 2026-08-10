// client/src/App.jsx
import { useEffect, useState } from 'react';
import ColorPicker from "./components/ColorPicker"
import Lobby from './Lobby';
import Game from './Game';
import { useGameState } from './useGameState';

function App() {
  const state = useGameState()

  if(!state.gameId) {
    return <Lobby onCreateGame={state.createGame} onJoinGame={state.joinGame} />
  }
  return <Game {...state}/>
}

export default App;