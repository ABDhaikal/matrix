import { cn } from "@/lib/utils";
import { FC } from "react";

interface GausMatixProps {
  matrixInput: any[][];
  matrixOutput: any[][];
  className?: string;
}

const GausMatix: FC<GausMatixProps> = ({
  matrixInput,
  matrixOutput,
  className,
}) => {
  if (matrixInput.length !== matrixOutput.length) {
    console.log("matrix input and output gacocok");
    return null;
  }
  // parsing jadi satu array

  const matrixlength = matrixInput.length;
  //   const oneDimensionalMatrix: any[][] = matrixInput.map((row, index) => [
  //     ...row,
  //     ...matrixOutput[index],
  //   ]);
  //   for (let i = 0; i < matrixlength; i++) {
  //     oneDimensionalMatrix[i].push(matrixOutput[i][0]);
  //   }

  return (
    <div
      className={cn(
        `  flex border-l-2 border-r-2 w-fit rounded-xl border-black`,
        className,
      )}
    >
      {/* bagian input */}
      <div className={`grid grid-cols-1`}>
        {matrixInput.map((row, rowIndex) => (
          <div
        key={rowIndex}
        style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
        className="grid gap-0 px-1"
          >
        {row.map((value, colIndex) => (
            <div
            key={colIndex}
            className="px-2 w-full h-full aspect-square text-center flex items-center justify-center overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
            {value.toFixed(3) }
            </div>
        ))}
          </div>
        ))}
      </div>
      {/* bagian output */}
      <div className={`grid grid-cols-1 border-l-2 border-black`}>
        {matrixOutput.map((row, rowIndex) => (
          <div key={rowIndex} className="grid gap-0">
            {row.map((value, colIndex) => (
              <div
                key={colIndex}
                className="px-2  w-full h-full haspect-square text-center flex items-center justify-center overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                {value.toFixed(3)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GausMatix;
