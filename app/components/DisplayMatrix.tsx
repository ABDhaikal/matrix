import { FC } from "react";

interface DisplayMatrixProps {
  matrix: any[][];
}

const DisplayMatrix: FC<DisplayMatrixProps> = ({ matrix }) => {
  const numCols = matrix[0]?.length || 0; // Jumlah kolom berdasarkan baris pertama
  return (
    <div className="max-w-75">
      {matrix.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="grid"
          style={{ gridTemplateColumns: `repeat(${numCols}, minmax(0, 1fr))` }}
        >
          {row.map((value, colIndex) => (
            <div
              key={colIndex}
              className="border px-2 border-black w-full aspect-square text-center flex items-center justify-center overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {value}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DisplayMatrix;
