"use client";

import { useState } from "react";
import DisplayMatrix from "../components/DisplayMatrix";
import InputMatrix from "../components/InputMatrix";
import InputRow from "./components/InputRow";

type Matrix = Array<Array<number | string>>;

const Tugas1bpage = () => {
  const [dimension, setDimension] = useState(3);
  const [numrow, setNumRow] = useState(dimension);
  const [matrixA, setMatrixA] = useState<Matrix>(
    Array.from({ length: dimension }, () => Array(dimension).fill("")),
  );

  const [matrixB, setMatrixB] = useState<Matrix>(
    Array.from({ length: dimension }, () => Array(dimension).fill("")),
  );
  const [scalarInput, setScalarInput] = useState("1");
  const [processState, setProcessState] = useState("");
  const [result, setResult] = useState<Matrix>([]);
  const [procesResult, setProcesResult] = useState<Matrix>([]);

  const toNumber = (value: number | string) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const updateMatrixCell = (
    matrix: Matrix,
    rowIndex: number,
    colIndex: number,
    value: string,
  ): Matrix => {
    const newMatrix = matrix.map((row) => [...row]);
    newMatrix[rowIndex][colIndex] = value;
    return newMatrix;
  };

  const handleDimensionChange = (newDimension: number) => {
    setDimension(newDimension);
    setNumRow(newDimension);
    setMatrixA(
      Array.from({ length: newDimension }, () => Array(newDimension).fill("")),
    );
    setMatrixB(
      Array.from({ length: newDimension }, () => Array(newDimension).fill("")),
    );
    setResult([]);
    setProcessState("");
    setProcesResult([]);
  };

  const handlePenjumlahan = () => {
    setProcessState("penjumlahan");
    const newResult = Array.from({ length: dimension }, (_, i) =>
      Array.from(
        { length: dimension },
        (_, j) => toNumber(matrixA[i][j]) + toNumber(matrixB[i][j]),
      ),
    );
    const newProcessResult = Array.from({ length: dimension }, (_, i) =>
      Array.from(
        { length: dimension },
        (_, j) => `${matrixA[i][j] || 0} + ${matrixB[i][j] || 0}`,
      ),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  const handlePengurangan = () => {
    setProcessState("pengurangan");
    const newResult = Array.from({ length: dimension }, (_, i) =>
      Array.from(
        { length: dimension },
        (_, j) => toNumber(matrixA[i][j]) - toNumber(matrixB[i][j]),
      ),
    );
    const newProcessResult = Array.from({ length: dimension }, (_, i) =>
      Array.from(
        { length: dimension },
        (_, j) => `${matrixA[i][j] || 0} - ${matrixB[i][j] || 0}`,
      ),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  const handlePerkalian = () => {
    setProcessState("perkalian");
    const newResult = Array.from({ length: dimension }, (_, i) =>
      Array.from({ length: dimension }, (_, j) => {
        let sum = 0;
        for (let k = 0; k < dimension; k += 1) {
          sum += toNumber(matrixA[i][k]) * toNumber(matrixB[k][j]);
        }
        return sum;
      }),
    );
    const newProcessResult = Array.from({ length: dimension }, (_, i) =>
      Array.from({ length: dimension }, (_, j) => {
        const terms = Array.from(
          { length: dimension },
          (_, k) => `(${matrixA[i][k] || 0}×${matrixB[k][j] || 0})`,
        );
        return terms.join(" + ");
      }),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  const handlePerkalianSkalar = () => {
    setProcessState("perkalian skalar");
    const scalar = toNumber(scalarInput);
    const newResult = Array.from({ length: dimension }, (_, i) =>
      Array.from(
        { length: dimension },
        (_, j) => toNumber(matrixA[i][j]) * scalar,
      ),
    );
    const newProcessResult = Array.from({ length: dimension }, (_, i) =>
      Array.from(
        { length: dimension },
        (_, j) => `${matrixA[i][j] || 0} × ${scalar}`,
      ),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  return (
    <div className="container flex items-center justify-center pt-2 flex-col">
      <h1 className="text-3xl font-bold p-2">Tugas 1B</h1>
      <div className="flex flex-col">
        <div className="text-center">
          Select Dimension: {dimension}x{dimension}
        </div>
        <div className="grid grid-cols-2">
          <div
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            onClick={() => handleDimensionChange(2)}
          >
            2x2
          </div>
          <div
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            onClick={() => handleDimensionChange(3)}
          >
            3x3
          </div>
          <InputRow
            numCols={dimension}
            ColsOnchange={handleDimensionChange}
            numRow={dimension}
            RowsOnchange={handleDimensionChange}
          />
        </div>

        {/* Input matrix */}
        <div className="flex items-center justify-around   gap-4">
          {/* input matrix A */}
          <InputMatrix
            matrix={matrixA}
            onChange={(newMatrix) => setMatrixA(newMatrix)}
            numCols={dimension}
            numRows={dimension}
          />
          {/* display matrix B */}
          <InputMatrix
            matrix={matrixB}
            onChange={(newMatrix) => setMatrixB(newMatrix)}
            numCols={dimension}
            numRows={dimension}
          />
        </div>

        <div className="flex items-center justify-center gap-2 my-2">
          <label htmlFor="scalar-input" className="text-sm font-medium">
            Skalar
          </label>
          <input
            id="scalar-input"
            type="number"
            value={scalarInput}
            onChange={(e) => setScalarInput(e.target.value)}
            className="border p-1 w-24"
          />
        </div>

        <h2 className="text-xl font-bold">Result</h2>
        <div className="grid grid-cols-4">
          <div
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            onClick={handlePenjumlahan}
          >
            penjumlahan
          </div>
          <div
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            onClick={handlePengurangan}
          >
            pengurangan
          </div>
          <div
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            onClick={handlePerkalian}
          >
            perkalian
          </div>
          <div
            className="cursor-pointer flex items-center justify-center p-2 m-2 bg-blue-500 text-white rounded-md"
            onClick={handlePerkalianSkalar}
          >
            perkalian skalar
          </div>
        </div>
        {processState && (
          <div className="p-2">
            <div className="mb-2 text-sm">Proses: {processState}</div>
            {procesResult.length > 0 && (
              <div className="mb-3">
                <h3 className="font-semibold mb-1">Process Matrix</h3>
                <DisplayMatrix matrix={procesResult} />
              </div>
            )}
            {result.length > 0 && (
              <div>
                <h3 className="font-semibold mb-1">Result Matrix</h3>
                <DisplayMatrix matrix={result} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tugas1bpage;
