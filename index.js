// server.js
const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const { randomUUID } = require('crypto');
const { generateStartingBoard, isValidRookMove } = require('./boardUtils.js');

const app = express();
const httpServer = createServer(app);       // Express hands off to raw http server
const io = new Server(httpServer);          // Socket.io attaches to THAT server
const games = new Map(); // gameId -> { boardState, turn, players: { red: socketId, black: socketId } }

app.use(express.static('public'));          // Express: serves your frontend files

io.on('connection', (socket) => {
    console.log('a player connected:', socket.id);

    socket.on('createGame', () => {
        const gameId = randomUUID().slice(0, 6);
        socket.join(gameId);

        const game = {
            boardState: generateStartingBoard(8, 8),
            turn: 'black',                          // black moves first
            players: { black: socket.id, red: null },
        };
        games.set(gameId, game);

        socket.emit('gameJoined', gameId);
        socket.emit('boardState', game.boardState);
        socket.emit('yourColor', 'black');
        socket.emit('turnChanged', game.turn);
    });

    socket.on('joinGame', (gameId) => {
        const game = games.get(gameId);
        if (!game) return;

        socket.join(gameId);

        // assign whichever color is still open
        let assignedColor = null;
        if (!game.players.red) {
            game.players.red = socket.id;
            assignedColor = 'red';
        } else if (!game.players.black) {
            game.players.black = socket.id;
            assignedColor = 'black';
        }

        socket.emit('gameJoined', gameId);
        socket.emit('boardState', game.boardState);
        socket.emit('yourColor', assignedColor); // null if game already has 2 players (spectator)
        socket.emit('turnChanged', game.turn);
        socket.to(gameId).emit('opponentJoined');
    });

    socket.on('move', ({ gameId, from, to }) => {
        const game = games.get(gameId);
        if (!game) return;

        // is it this socket's turn?
        const playerForCurrentTurn = game.players[game.turn];
        if (playerForCurrentTurn !== socket.id) {
            socket.emit('invalidMove');
            return;
        }

        // does the piece being moved actually belong to the current turn's color?
        const movingPiece = game.boardState.squares[from];
        if (!movingPiece || !movingPiece.isOccupied) {
            socket.emit('invalidMove');
            return;
        }
        const movingColor = movingPiece.isRed ? 'red' : 'black';
        if (movingColor !== game.turn) {
            socket.emit('invalidMove');
            return;
        }

        if (!isValidRookMove(game.boardState, from, to)) {
            socket.emit('invalidMove');
            return;
        }

        game.boardState.squares[to] = game.boardState.squares[from];
        game.boardState.squares[from] = { isOccupied: false, isRed: false };

        game.turn = game.turn === 'red' ? 'black' : 'red'; // flip turn

        io.to(gameId).emit('boardUpdated', game.boardState);
        io.to(gameId).emit('turnChanged', game.turn);
    });

    socket.on('disconnect', () => {
        console.log('player left:', socket.id);
    });
});

httpServer.listen(3000, () => console.log('listening on 3000'));