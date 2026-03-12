import { FC } from "react";

interface InputMatrixProps {
  matrix: any[][];
  onChange: (matrix: any[][]) => void;
  numCols: number;
  numRows: number;
}

const InputMatrix: FC<InputMatrixProps> = ({ matrix, onChange, numCols }) => {
  const isValidFloatInput = (value: string) => {
    const floatRegex = /^-?\d*(\.\d*)?$/;
    return floatRegex.test(value);
  };

  const handleInputChange = (
    value: string,
    rowIndex: number,
    colIndex: number,
  ) => {
    if (!isValidFloatInput(value)) {
      return;
    }

    const newMatrix = matrix.map((row) => [...row]);
    newMatrix[rowIndex][colIndex] = value;
    onChange(newMatrix);
  };

  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: `repeat(${numCols}, minmax(0, 1fr))` }}
    >
      {matrix.map((row, i) =>
        row.map((cell, j) => (
          <input
            key={`${i}-${j}`}
            type="text"
            inputMode="decimal"
            value={cell}
            onChange={(e) => handleInputChange(e.target.value, i, j)}
            className="border p-1 w-16 "
          />
        )),
      )}
    </div>
  );
};

export default InputMatrix;
