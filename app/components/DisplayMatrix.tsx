import { cn } from "@/lib/utils";
import { FC } from "react";

interface DisplayMatrixProps {
  matrix: any[][];
  className?: string;
}

const DisplayMatrix: FC<DisplayMatrixProps> = ({ matrix, className }) => {
  // const numCols = matrix[0]?.length || 0; // Jumlah kolom berdasarkan baris pertama
  return (
    <div
      className={cn(
        "min-w-30 border-l-2 border-r-2 border-black rounded-xl relative",
        className,
      )}
    >
      {matrix.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-flow-col ">
          {row.map((value, colIndex) => (
            <div
              key={colIndex}
              className=" px-4  min-w-10 flex aspect-square text-center  items-center justify-center overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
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
