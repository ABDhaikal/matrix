"use client";
import { useState } from "react";
import Soal1a from "./components/Soal1a";
import InputPersamaan from "../components/InputPersamaan";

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
  // const [result, setResult] = useState<GaussJordanResult | null>(null);

  const handleChangeDimension = (newDimension: number) => {
    setDimension(newDimension);
    setMatrixInput(
      Array.from({ length: newDimension }, () =>
        Array.from({ length: newDimension }, () => 0),
      ),
    );
    setOutputMatrix(Array.from({ length: newDimension }, () => [0]));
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
  };

  return (
    <div className="flex flex-col items-center justify-center container mx-auto space-y-4">
      <Soal1a />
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
      <div className="flex w-full items-center justify-center">
        <section className="flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-4">bagian langkah</h2>
        </section>
      </div>
    </div>
  );
};

export default Tugas1a;
