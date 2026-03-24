"use client";
import { useState } from "react";
import Soal1a from "./components/Soal1a";
import InputPersamaan from "../components/InputPersamaan";
import DisplayEliminasi from "./components/DisplayEliminasi";
import { eliminasi, EliminasiResult } from "@/utils/eliminasi";

const Tugas1a = () => {
  const [dimension, setDimension] = useState(3);
  const [matrixInput, setMatrixInput] = useState<number[][]>(
    Array.from({ length: dimension }, () =>
      Array.from({ length: dimension }, () => 0),
    ),
  );
  const [outputMatrix, setOutputMatrix] = useState<number[][]>(
    Array.from({ length: dimension }, () => [0]),
  );
  const [result, setResult] = useState<EliminasiResult | null>(null);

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

    const outputM = outputMatrix.map((row) => {
      return row.map((cell) => {
        const parsed = Number(cell);
        return Number.isNaN(parsed) ? 0 : parsed;
      });
    });

    const _result = eliminasi({ coefficients: inputM, constants: outputM.map((row) => row[0]) });
    setResult(_result);
  };
  console.log("result", result);

  return (
    <div className="flex flex-col items-center justify-center container mx-auto space-y-4">
      <Soal1a />
      <InputPersamaan
        className="w-fit"
        dimension={dimension}
        inputMatrix={matrixInput}
        outputMatrix={outputMatrix}
        startIndex={120}
        maxdimension={3}
        onChangeDimension={handleChangeDimension}
        onChangeOutputMatrix={setOutputMatrix}
        onChangeMatrix={setMatrixInput}
        handleSubmit={handleSubmit}
      />
      {result && <DisplayEliminasi result={result} />}
    </div>
  );
};

export default Tugas1a;
