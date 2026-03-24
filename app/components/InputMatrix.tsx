"use client";
import { FC } from "react";

interface InputMatrixProps {
  matrix: number[][];
  onChange: (matrix: number[][]) => void;
  numCols: number;
  numRows: number;
}

const InputMatrix: FC<InputMatrixProps> = ({
  matrix,
  onChange,
  numCols,
  numRows,
}) => {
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
    newMatrix[rowIndex][colIndex] = parseFloat(value);
    onChange(newMatrix);
  };

  return (
    <div className={` border-[#413014]  overflow-scroll no-scrollbar my-4 font-mono`}>
      {matrix.map((row, i) => (
        <div key={i} className="flex">
          {row.map((cell, j) => (
            <input
              key={`${i}-${j}`}
              type="number"
              inputMode="decimal"
              value={cell}
              onChange={(e) => handleInputChange(e.target.value, i, j)}
              className="border p-1 text-center bg-[#dfa100]/50 w-16 border-[#413014] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] "
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default InputMatrix;
