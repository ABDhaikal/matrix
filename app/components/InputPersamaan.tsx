"use client";
import BasicButon from "@/app/components/BasicButon";
import InputMatrix from "@/app/components/InputMatrix";
import RandomButton from "@/app/components/RandomButton";
import UploadCSVMatrixButton from "@/app/components/UploadCSVMatrixButton";
import { cn } from "@/lib/utils";
import { FC, useEffect, useState } from "react";

interface InputPersamaanProps {
  dimension: number;
  maxdimension?: number;
  inputMatrix: number[][];
  outputMatrix: number[][];
  onChangeDimension: (newDimension: number) => void;
  onChangeMatrix: (newMatrix: number[][]) => void;
  onChangeOutputMatrix: (newMatrix: number[][]) => void;
  handleSubmit: () => void;
  startIndex?: number;
  className?: string;
}
const InputPersamaan: FC<InputPersamaanProps> = ({
  dimension,
  maxdimension,
  inputMatrix,
  outputMatrix,
  onChangeDimension,
  onChangeMatrix,
  onChangeOutputMatrix,
  handleSubmit,
  startIndex = 97,
  className,
}) => {
  const handleCSVChangeColSize = (newSizeCol: number) => {
    if (newSizeCol !== dimension + 1) {
      return;
    }
    onChangeDimension(newSizeCol - 1);
  };
  const handleCSVInput = (matrix: number[][]) => {
    if (matrix[0].length !== dimension + 1) {
      alert(
        `CSV harus memiliki ${dimension + 1} kolom (termasuk kolom hasil).`,
      );
      return;
    }
    const newInputMatrix = matrix.map((row) => row.slice(0, dimension));
    const newOutputMatrix = matrix.map((row) => [row[dimension]]);
    onChangeMatrix(newInputMatrix);
    onChangeOutputMatrix(newOutputMatrix);
  };

  return (
    <div
      className={cn(
        "flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8 rounded-4xl text-black",
        className,
      )}
    >
      <h2 className="font-bold text-2xl">Input Matriks :</h2>
      <div className="flex space-x-2 items-center">
        <p> ukuran Dimensi :</p>
        <input
          type="number"
          min={1}
          max={maxdimension || 10}
          value={dimension}
          onChange={(e) => {
            onChangeDimension(parseInt(e.target.value));
          }}
          className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
        />
      </div>

      <div className="flex space-x-2 items-center">
        <p> Random Value :</p>
        <RandomButton
          sizeCol={dimension}
          sizeRow={dimension}
          onMatrixGenerated={(gen) => onChangeMatrix(gen as number[][])}
          sizeColOutput={1}
          sizeRowOutput={dimension}
          onOutputMatrixGenerated={(gen) =>
            onChangeOutputMatrix(gen as number[][])
          }
        />
      </div>

      <div className="flex space-x-2 items-center">
        <p> Input File CSV :</p>
        <UploadCSVMatrixButton
          onMatrixInput={(matrix) => {
            handleCSVInput(matrix as number[][]);
          }}
          sizeCol={dimension + 1}
          sizeRow={dimension}
          onChangeColSize={handleCSVChangeColSize}
          onChangeRowSize={(newSize) => onChangeDimension(newSize)}
          canChangeSize={true}
          mustSquare={false}
        />
      </div>

      {/* nampilin Input */}
      <div className="flex items-center justify-center w-full gap-4">
        <InputMatrix
          matrix={inputMatrix}
          onChange={(newMatrix) => onChangeMatrix(newMatrix)}
          numCols={dimension}
          numRows={dimension}
        />
        <div className="  h-full items-center justify-center text-5xl ">.</div>
        {inputMatrix.length > 0 && (
          <div className="grid grid-cols-1 items-center justify-center border-l-2 border-r-2 border-black my-4 rounded-4xl">
            <div className="flex flex-col items-center justify-center h-full px-2">
              {
                // print x y z
                inputMatrix[0].map((_, index) => (
                  <div key={index} className="text-lg font-bold">
                    {String.fromCharCode(startIndex + index)}
                  </div>
                ))
              }
            </div>
          </div>
        )}
        <div className="flex h-full items-center justify-center text-5xl ">
          =
        </div>
        <InputMatrix
          matrix={outputMatrix}
          onChange={(newMatrix) => onChangeOutputMatrix(newMatrix)}
          numCols={1}
          numRows={dimension}
        />
      </div>
      <div className="flex w-full items-center justify-center">
        <BasicButon
          onclick={() => {
            handleSubmit();
          }}
        >
          Submit
        </BasicButon>
      </div>
    </div>
  );
};

export default InputPersamaan;
