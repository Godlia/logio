// client/src/useGameState.js
import { useState, useEffect } from 'react';
import { socket } from './socket';

export function useGameState() {
    const [gameId, setGameId] = useState(null);
    const [boardState, setBoardState] = useState(null);
    const [connected, setConnected] = useState(socket.connected);
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
        const onConnect = () => setConnected(true);
        const onDisconnect = () => setConnected(false);
        const onGameJoined = (id) => setGameId(id);
        const onBoardState = (state) => setBoardState(state);
        const onBoardUpdated = (state) => setBoardState(state);
        const onInvalidMove = () => {
            console.log("invalid move");
        };

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);
        socket.on('gameJoined', onGameJoined);
        socket.on('boardState', onBoardState);
        socket.on('boardUpdated', onBoardUpdated);
        socket.on('invalidMove', onInvalidMove);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
            socket.off('gameJoined', onGameJoined);
            socket.off('boardState', onBoardState);
            socket.off('boardUpdated', onBoardUpdated);
            socket.off('invalidMove', onInvalidMove);
        };
    }, []);

    // actions — the "write" side, paired with the "read" state above
    const createGame = () => socket.emit('createGame');
    const joinGame = (id) => socket.emit('joinGame', id);
    const changeColor = (hexcode) => socket.emit('changeColor', { gameId, hexcode });

    const selectSquare = (index) => {
        if (!boardState) return;

        if (selectedIndex === null) {
            // only allow selecting occupied squares
            if (boardState.squares[index].isOccupied) {
                setSelectedIndex(index);
            }
            return;
        }

        if (selectedIndex === index) {
            setSelectedIndex(null); // clicking the same square deselects
            return;
        }

        // attempt the move — server validates, broadcasts boardUpdated on success
        socket.emit('move', { gameId, from: selectedIndex, to: index });
        setSelectedIndex(null);
    };

    return {
        gameId,
        connected,
        boardState,
        selectedIndex,
        createGame,
        joinGame,
        selectSquare,
    };
}