import { useState, useCallback } from 'react'

const SelectableGrid = ({ rows = 10, cols = 10 }) => {
    const [selectedCells, setSelectedCells] = useState([]);
    const [isMouseDown, setIsMouseDown] = useState(false);

    function handleMouseUp() {
        setIsMouseDown(false);
    }

    function handleMouseDown(index) {
        setIsMouseDown(true);
        setSelectedCells([index]);
    }

    const handleMouseEnter = useCallback((index) => {
        if (isMouseDown) {
            const startingIndex = selectedCells[0];
            const currentIndex = index;

            const startRow = Math.floor((startingIndex - 1) / cols);
            const startCol = (startingIndex - 1) % cols;
            const endRow = Math.floor((currentIndex - 1) / cols);
            const endCol = (currentIndex - 1) % cols;

            const minRow = Math.min(startRow, endRow);
            const maxRow = Math.max(startRow, endRow);
            const minCol = Math.min(startCol, endCol);
            const maxCol = Math.max(startCol, endCol);

            const newSelectedCells = [];
            for (let row = minRow; row <= maxRow; row++) {
                for (let col = minCol; col <= maxCol; col++) {
                    newSelectedCells.push(row * cols + col + 1);
                }
            }
            setSelectedCells(newSelectedCells);
        }
    }, [isMouseDown]);

    return (
        <div
            className="grid-container"
            style={{ "--rows": rows, "--cols": cols }}
            onMouseUp={handleMouseUp}
        >
            {[...Array(rows * cols).keys()].map((index) => (
                <div
                    key={index}
                    className={`grid-item ${selectedCells.includes(index) ? 'selected-grid' : ''}`}
                    onMouseDown={() => handleMouseDown(index)}
                    onMouseEnter={() => handleMouseEnter(index)}
                >
                    {index + 1}
                </div>
            ))}
        </div>
    )
}

export default SelectableGrid
