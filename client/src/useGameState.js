// client/src/useGameState.js
import { useRef, useState, useEffect } from 'react';
import { socket } from './socket';

export function useGameState() {
    const [gameId, setGameId] = useState(null);
    const [boardState, setBoardState] = useState(null);
    const [connected, setConnected] = useState(socket.connected);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [yourColor, setYourColor] = useState(null);
    const [turn, setTurn] = useState(null);
    const [winner, setWinner] = useState(null);
    const [rematchWaiting, setRematchWaiting] = useState(null);
    const [previousBoard, setPreviousBoard] = useState(null);
    const currentBoardRef = useRef(null);

    useEffect(() => {
        const onConnect = () => setConnected(true);
        const onDisconnect = () => setConnected(false);
        const onGameJoined = (id) => setGameId(id);
        const onBoardState = (state) => {
            currentBoardRef.current = state
            setBoardState(state);
        }
        const onBoardUpdated = (state) => {
            setPreviousBoard(currentBoardRef.current);
            currentBoardRef.current = state;
            setBoardState(state);
        }
        const onYourColor = (color) => setYourColor(color);
        const onTurnChanged = (color) => setTurn(color);
        const onGameOver = (color) => setWinner(color);
        const onRematchRequested = (socketId) => {
            if (socketId === socket.id) setRematchWaiting(true);
        };
        const onRematchStarted = () => {
            setWinner(null);
            setRematchWaiting(false);
        }
        const onInvalidMove = () => {
            console.log("invalid move");
        };

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);
        socket.on('gameJoined', onGameJoined);
        socket.on('boardState', onBoardState);
        socket.on('boardUpdated', onBoardUpdated);
        socket.on('yourColor', onYourColor);
        socket.on('turnChanged', onTurnChanged);
        socket.on('invalidMove', onInvalidMove);
        socket.on('gameOver', onGameOver);
        socket.on('rematchRequested', onRematchRequested);
        socket.on('rematchStarted', onRematchStarted);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
            socket.off('gameJoined', onGameJoined);
            socket.off('boardState', onBoardState);
            socket.off('boardUpdated', onBoardUpdated);
            socket.off('yourColor', onYourColor);
            socket.off('turnChanged', onTurnChanged);
            socket.off('invalidMove', onInvalidMove);
            socket.off('gameOver', onGameOver);
            socket.off('rematchRequested', onRematchRequested);
            socket.off('rematchStarted', onRematchStarted);
        };
    }, []);

    // actions — the "write" side, paired with the "read" state above
    const createGame = () => socket.emit('createGame');
    const joinGame = (id) => socket.emit('joinGame', id);
    const requestRematch = () => socket.emit('requestRematch', gameId);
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
        boardState,
        connected,
        selectedIndex,
        yourColor,
        turn,
        createGame,
        joinGame,
        selectSquare,
        winner,
        rematchWaiting,
        requestRematch,
        previousBoard,
    };
}