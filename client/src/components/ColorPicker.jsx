function ColorPicker({ onColorChanged }) {
    return <input type="color" onChange={(e) => onColorChanged(e.target.value)} />;
}

export default ColorPicker;