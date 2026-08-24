import "./Square.css";

function Square({ isRed, isOccupied, isSelected, onClick, wasMovedGhost }) {
    return (
        <div
            className={`square${isSelected ? " selected" : ""}`}
            style={{
                backgroundColor: isOccupied ? (isRed ? "#ff0000" : "#000000") : (wasMovedGhost ? "#54555138" : "#aaaaaa"),
            }}
            onClick={onClick}
        />
    );
}

export default Square;