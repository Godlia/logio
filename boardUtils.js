// client/src/boardUtils.js

function generateStartingBoard(width, height) {
    const squares = Array.from({ length: width * height }, () => ({
        isOccupied: false,
        isRed: false,
    }));

    const setSquare = (x, y, isRed) => {
        const idx = y * width + x;
        squares[idx] = { isOccupied: true, isRed };
    };

    const corners = [
        { cx: 0, cy: 0 },
        { cx: width - 1, cy: 0 },
        { cx: 0, cy: height - 1 },
        { cx: width - 1, cy: height - 1 },
    ];

    corners.forEach(({ cx, cy }) => {
        const dx = cx === 0 ? 1 : -1;
        const dy = cy === 0 ? 1 : -1;
        const sameCorner = (cx === 0) === (cy === 0); // top-left / bottom-right pairing

        const horizIsRed = !sameCorner;
        const vertIsRed = sameCorner;

        setSquare(cx + dx, cy, horizIsRed);
        setSquare(cx, cy + dy, vertIsRed);
    });

    return { width, height, squares };
}

function isValidRookMove(boardState, from, to) {
    const { width, height, squares } = boardState;

    if (from === to) return false;
    if (from < 0 || from >= squares.length || to < 0 || to >= squares.length) return false;
    if (!squares[from].isOccupied) return false;
    if (squares[to].isOccupied) return false; // no capturing — destination must be empty

    const fromX = from % width, fromY = Math.floor(from / width);
    const toX = to % width, toY = Math.floor(to / width);

    const sameRow = fromY === toY;
    const sameCol = fromX === toX;
    if (!sameRow && !sameCol) return false; // must move in a straight line

    // walk the path between from and to, excluding the endpoints, checking it's clear
    const stepX = Math.sign(toX - fromX);
    const stepY = Math.sign(toY - fromY);
    let x = fromX + stepX;
    let y = fromY + stepY;

    while (x !== toX || y !== toY) {
        const idx = y * width + x;
        if (squares[idx].isOccupied) return false; // blocked
        x += stepX;
        y += stepY;
    }

    return true;
}

module.exports = { generateStartingBoard, isValidRookMove };