"use client";

import { useState } from "react";
import InputMatrix from "../components/InputMatrix";
import RandomButton from "../components/RandomButton";
import UploadCSVMatrixButton from "../components/UploadCSVMatrixButton";
import Soal1c from "./components/Soal1c";
import BasicButon from "../components/BasicButon";
import { LaplaceExpansionResult, laplaceExpansion } from "@/utils/laplaceExpansion";
import DisplayProcess from "./components/DisplayProcess";
import { Matrix } from "@/types/matrix";

const Tugas1c = () => {
  const [dimension, setDimension] = useState(3);

  const [matrix, setMatrix] = useState<Number[][]>(
    Array.from({ length: dimension }, () =>
      Array.from({ length: dimension }, () => 0),
    ),
  );
  const [result, setResult] = useState<LaplaceExpansionResult>({
    mainMatrix: [],
    multiplicativeFactors: null,
    subMatrices: null,
    subresults: null,
    determinant: 0,
    determinantCalculation: "",
    error: null,
  });

  const handleChangeDimension = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMatrix(
      Array.from({ length: Number(e.target.value) }, () =>
        Array.from({ length: Number(e.target.value) }, () => 0),
      ),
    );
  };
  return (
    <main className=" container mx-auto flex flex-col items-center justify-center  space-y-4  p-5">
      {/* bagian soal */}
      <Soal1c />

      {/* bagian input  */}

      <div className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8 rounded-4xl text-black">
        <h2 className="font-bold text-2xl">Input Matriks :</h2>
        <div className="flex space-x-2 items-center">
          <p> ukuran Dimensi :</p>
          <input
            type="number"
            min={1}
            max={10}
            value={dimension}
            onChange={(e) => {
              setDimension(parseInt(e.target.value));
              handleChangeDimension(e);
            }}
            className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
          />
        </div>

        <div className="flex space-x-2 items-center">
          <p> Random Value :</p>
          <RandomButton
            sizeCol={dimension}
            sizeRow={dimension}
            onMatrixGenerated={(gen) => setMatrix(gen as Number[][])}
            onClick={() => {}}
          />
        </div>

        <div className="flex space-x-2 items-center">
          <p> Input File CSV :</p>
          <UploadCSVMatrixButton
            onMatrixInput={(matrix) => {
              setMatrix(matrix as Number[][]);
            }}
            sizeCol={dimension}
            sizeRow={dimension}
            onChangeColSize={(newSize) => setDimension(newSize)}
            onChangeRowSize={(newSize) => setDimension(newSize)}
            canChangeSize={true}
            mustSquare={true}
          />
        </div>

        {/* nampilin Input */}
        <InputMatrix
          matrix={matrix}
          onChange={(newMatrix) => setMatrix(newMatrix)}
          numCols={dimension}
          numRows={dimension}
        />

        <div className="flex w-full items-center justify-center">
          <BasicButon
            onclick={() => {
              const res = laplaceExpansion(matrix as Matrix);
              if (res.error) {
                alert(res.error);
              }
              setResult(res);
            }}
          >
            Submit
          </BasicButon>
        </div>
      </div>

      {/* display hasil */}
      <DisplayProcess result={result} />
    </main>
  );
};

export default Tugas1c;
