"use client";

import { GaussJordan, GaussJordanResult } from "@/utils/gausJordan";
import { useState } from "react";
import InputPersamaan from "../components/InputPersamaan";
import Soal1e from "./components/Soal1e";
import GausResult from "./components/GausResult";

const Tugas1e = () => {
  const [dimension, setDimension] = useState(3);
  const [matrixInput, setMatrixInput] = useState<number[][]>(
    Array.from({ length: dimension }, () =>
      Array.from({ length: dimension }, () => 0),
    ),
  );
  const [matrixInputDisplay, setMatrixInputDisplay] = useState<number[][]>(
    Array.from({ length: dimension }, () =>
      Array.from({ length: dimension }, () => 0),
    ),
  );
  const [outputMatrix, setOutputMatrix] = useState<number[][]>(
    Array.from({ length: dimension }, () => [0]),
  );
  const [outputMatrixDisplay, setOutputMatrixDisplay] = useState<number[][]>(
    Array.from({ length: dimension }, () => [0]),
  );
  const [result, setResult] = useState<GaussJordanResult | null>(null);

  const handleChangeDimension = (newDimension: number) => {
    setDimension(newDimension);
    setMatrixInput(
      Array.from({ length: newDimension }, () =>
        Array.from({ length: newDimension }, () => 0),
      ),
    );
    setOutputMatrix(Array.from({ length: newDimension }, () => [0]));

    setResult(null);
  };

  const handleSubmit = () => {
    const inputM = matrixInput.map((row) =>
      row.map((cell) => {
        const parsed = Number(cell);
        return Number.isNaN(parsed) ? 0 : parsed;
      }),
    );
    setMatrixInputDisplay(matrixInput);
    setOutputMatrixDisplay(outputMatrix);

    const outputM = outputMatrix.map((row) => {
      return row.map((cell) => {
        const parsed = Number(cell);
        return Number.isNaN(parsed) ? 0 : parsed;
      });
    });

    const _result = GaussJordan(inputM, outputM);
    setResult(_result);
  };

  console.log("inputconst ", outputMatrix);
  console.log("inputcoeff ", matrixInput);
  return (
    <div className="flex flex-col items-center justify-center container mx-auto space-y-4">
      <Soal1e />
      <InputPersamaan
        className="w-fit"
        dimension={dimension}
        inputMatrix={matrixInput}
        outputMatrix={outputMatrix}
        onChangeDimension={handleChangeDimension}
        onChangeOutputMatrix={setOutputMatrix}
        onChangeMatrix={setMatrixInput}
        handleSubmit={handleSubmit}
      />
      {result && (
        <GausResult
          result={result}
          matrixInput={matrixInputDisplay}
          matrixOutput={outputMatrixDisplay}
        />
      )}
    </div>
  );
};

export default Tugas1e;
