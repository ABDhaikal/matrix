"use client";

import { useState } from "react";
import { carmerRulesResult, carmersRules } from "@/utils/carmersRule";
import InputPersamaan from "./components/InputPersamaan";
import DisplayCarmersResult from "./components/DisplayCarmersResult";
import Soal1d from "./components/Soal1d";

const Tugas1d = () => {
  const [dimension, setDimension] = useState(3);
  const [matrixInput, setMatrixInput] = useState<(number | string)[][]>(
    Array.from({ length: dimension }, () =>
      Array.from({ length: dimension }, () => 0),
    ),
  );
  const [outputMatrix, setOutputMatrix] = useState<(number | string)[][]>(
    Array.from({ length: dimension }, () => [0]),
  );
  const [result, setResult] = useState<carmerRulesResult | null>(null);

  const handleChangeDimension = (newDimension: number) => {
    setDimension(newDimension);
    setMatrixInput(
      Array.from({ length: newDimension }, () =>
        Array.from({ length: newDimension }, () => 0),
      ),
    );
    setOutputMatrix(
      Array.from({ length: newDimension }, () => [0]),
    );
    setResult(null);
  };

  const handleSubmit = () => {
    const coefficients = matrixInput.map((row) =>
      row.map((cell) => {
        const parsed = Number(cell);
        return Number.isNaN(parsed) ? 0 : parsed;
      }),
    );

    const constants = outputMatrix.map((row) => {
      const parsed = Number(row[0]);
      return Number.isNaN(parsed) ? 0 : parsed;
    });

    const _result = carmersRules({ coefficients, constants });
    setResult(_result);
  };

  return (
    <div className="flex flex-col items-center justify-center container mx-auto space-y-4">
      <Soal1d />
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
      {result && <DisplayCarmersResult result={result} />}
    </div>
  );
};

export default Tugas1d;
