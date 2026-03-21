"use client";

import { useState } from "react";
import InputPersamaan from "./components/InputPersamaan";
import Soal1d from "./components/Soal1d";

const Tugas1d = () => {
  const [dimension, setDimension] = useState(3);
  const [matrixInput, setMatrixInput] = useState<Number[][]>(
    Array.from({ length: dimension }, () =>
      Array.from({ length: dimension }, () => 0),
    ),
  );
  const [outputMatrix, setOutputMatrix] = useState<Number[][]>(
    Array.from({ length: dimension }, () => [0]),
  );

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
  };

  const handleSubmit = () => {};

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
    </div>
  );
};

export default Tugas1d;
