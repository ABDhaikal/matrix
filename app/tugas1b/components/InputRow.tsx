"use client";
import { FC, useState } from "react";

interface InputRowProps {
  numCols: number;
  ColsOnchange: (rowIndex: number) => void;
  numRow: number;
  RowsOnchange: (rowIndex: number) => void;
}

const InputRow: FC<InputRowProps> = ({
  numCols,
  ColsOnchange,
  numRow,
  RowsOnchange,
}) => {
  return (
    <div>
      <div>
        <p>Input Num Cols: {numCols}</p>
        <div className="grid grid-cols-2">
          <div
            onClick={() => ColsOnchange(2)}
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
          >
            2
          </div>
          <div onClick={() => ColsOnchange(3)}>
            <div
              onClick={() => ColsOnchange(3)}
              className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            >
              3
            </div>
          </div>
        </div>
      </div>
      <div>
        <p>Input Num Rows: {numRow}</p>
        <input
          type="number"
          value={numRow}
          onChange={(e) => RowsOnchange(Number(e.target.value))}
        />
      </div>
      <div></div>
      InputRow <div></div>
    </div>
  );
};

export default InputRow;
