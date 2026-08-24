import "./Board.css";
import Square from "./Square";


function Board({ boardState, selectedIndex, selectSquare, previousBoard }) {
    if (!boardState) return <p>Loading board...</p>;

    const { width, height, squares } = boardState;
    const gridStyle = {
        gridTemplateColumns: `repeat(${width}, 1fr)`,
        gridTemplateRows: `repeat(${height}, 1fr)`,
    };

    if (previousBoard != null) {
        const previousSquares = previousBoard.squares;
        // create difference in boards to find the moved piece
        for (let i = 0; i < squares.length; i += 1) {
            console.log(i);
            if(previousSquares[i].isOccupied != squares[i].isOccupied) {
                squares[i].wasMovedGhost = true;
            }

        }
    }


    return (
        <div className="board" style={gridStyle}>
            {squares.map((square, i) => (

                <Square
                    key={i}
                    isOccupied={square.isOccupied}
                    isRed={square.isRed}
                    isSelected={i === selectedIndex}
                    onClick={() => selectSquare(i)}
                    wasMovedGhost={square.wasMovedGhost}
                />
            ))}
        </div>
    );
}

export default Board;