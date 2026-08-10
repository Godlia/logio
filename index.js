// server.js
const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const { randomUUID } = require('crypto');
const { generateStartingBoard, isValidRookMove } = require('./boardUtils.js');

const app = express();
const httpServer = createServer(app);       // Express hands off to raw http server
const io = new Server(httpServer);          // Socket.io attaches to THAT server
const games = new Map(); // gameId -> boardState

app.use(express.static('public'));          // Express: serves your frontend files

io.on('connection', (socket) => {
    console.log('a player connected:', socket.id);

    socket.on('joinGame', (gameId) => {
        socket.join(gameId);                    // Socket.io: room = one game session
    });

    socket.on('disconnect', () => {
        console.log('player left:', socket.id);
    });


    socket.on('createGame', () => {
        const gameId = randomUUID().slice(0, 6);
        socket.join(gameId);
        const boardState = generateStartingBoard(8, 8);
        games.set(gameId, boardState);
        socket.emit('gameJoined', gameId);
        socket.emit('boardState', boardState);
    });

    socket.on('joinGame', (gameId) => {
        socket.join(gameId);
        socket.emit('gameJoined', gameId);
        const boardState = games.get(gameId);
        if (boardState) socket.emit('boardState', boardState);
        socket.to(gameId).emit('opponentJoined');
    });

    socket.on('move', ({ gameId, from, to }) => {
        const boardState = games.get(gameId);
        if (!boardState) return;

        if (!isValidRookMove(boardState, from, to)) {
            socket.emit('invalidMove'); // optional: let the client show feedback
            return;
        }

        boardState.squares[to] = boardState.squares[from];
        boardState.squares[from] = { isOccupied: false, isRed: false };

        io.to(gameId).emit('boardUpdated', boardState);
    });






});


httpServer.listen(3000, () => console.log('listening on 3000'));