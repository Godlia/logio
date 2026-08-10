import "./Board.css";
import Square from "./Square";

function Board({ bgColor, boardState, selectedIndex, selectSquare }) {
    if (!boardState) return <p>Loading board...</p>;

    const { width, height, squares } = boardState;

    const gridStyle = {
        gridTemplateColumns: `repeat(${width}, 1fr)`,
        gridTemplateRows: `repeat(${height}, 1fr)`,
        backgroundColor: bgColor,
    };

    return (
        <div className="board" style={gridStyle}>
            {squares.map((square, i) => (
                <Square
                    key={i}
                    isOccupied={square.isOccupied}
                    isRed={square.isRed}
                    isSelected={i === selectedIndex}
                    onClick={() => selectSquare(i)}
                />
            ))}
        </div>
    );
}

export default Board;