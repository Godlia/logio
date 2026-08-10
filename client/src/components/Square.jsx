import "./Square.css";

function Square({ isRed, isOccupied, isSelected, onClick }) {
    return (
        <div
            className={`square${isSelected ? " selected" : ""}`}
            style={{
                backgroundColor: isOccupied ? (isRed ? "#ff0000" : "#000000") : "#aaaaaa",
            }}
            onClick={onClick}
        />
    );
}

export default Square;