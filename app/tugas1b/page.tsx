"use client";

import { useEffect, useState } from "react";
import DisplayMatrix from "../components/DisplayMatrix";
import InputMatrix from "../components/InputMatrix";
import Soal1b from "./components/Soal1b";
import { RefreshCcw, Upload } from "lucide-react";
import BasicButon from "../components/BasicButon";
import { Matrix } from "@/types/matrix";

const Tugas1bpage = () => {
  const [numrowA, setNumRowA] = useState(3);
  const [numcolsA, setNumColsA] = useState(3);
  const [numcolsB, setNumColsB] = useState(3);
  const [matrixA, setMatrixA] = useState<Matrix>(
    Array.from({ length: numrowA }, () => Array(numcolsA).fill("")),
  );

  const [matrixB, setMatrixB] = useState<Matrix>(
    Array.from({ length: numcolsA }, () => Array(numcolsB).fill("")),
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

  const handlePenjumlahan = () => {
    setProcessState("penjumlahan");
    const newResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from(
        { length: numcolsA },
        (_, j) => toNumber(matrixA[i][j]) + toNumber(matrixB[i][j]),
      ),
    );
    const newProcessResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from(
        { length: numcolsA },
        (_, j) => `${matrixA[i][j] || 0} + ${matrixB[i][j] || 0}`,
      ),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  const handlePengurangan = () => {
    setProcessState("pengurangan");
    const newResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from(
        { length: numcolsA },
        (_, j) => toNumber(matrixA[i][j]) - toNumber(matrixB[i][j]),
      ),
    );
    const newProcessResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from(
        { length: numcolsA },
        (_, j) => `${matrixA[i][j] || 0} - ${matrixB[i][j] || 0}`,
      ),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  const handlePerkalian = () => {
    setProcessState("perkalian");
    const newResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from({ length: numcolsB }, (_, j) => {
        let sum = 0;
        for (let k = 0; k < numcolsA; k += 1) {
          sum += toNumber(matrixA[i][k]) * toNumber(matrixB[k][j]);
        }
        return sum;
      }),
    );
    const newProcessResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from({ length: numcolsB }, (_, j) => {
        const terms = Array.from(
          { length: numcolsA },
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
    const newResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from(
        { length: numcolsA },
        (_, j) => toNumber(matrixA[i][j]) * scalar,
      ),
    );
    const newProcessResult = Array.from({ length: numrowA }, (_, i) =>
      Array.from(
        { length: numcolsA },
        (_, j) => `${matrixA[i][j] || 0} × ${scalar}`,
      ),
    );
    setResult(newResult);
    setProcesResult(newProcessResult);
  };

  useEffect(() => {
    setMatrixA(Array.from({ length: numrowA }, () => Array(numcolsA).fill("")));
    setMatrixB(
      Array.from({ length: numcolsA }, () => Array(numcolsB).fill("")),
    );
  }, [numrowA, numcolsA]);

  useEffect(() => {
    setMatrixB(
      Array.from({ length: numcolsA }, () => Array(numcolsB).fill("")),
    );
  }, [numcolsA, numcolsB]);

  return (
    <div className="container flex items-center justify-center pt-2 flex-col space-y-6 mx-auto p-5">
      <h1 className="text-3xl font-bold p-2">Tugas 1B</h1>
      <Soal1b />

      <div className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8 rounded-4xl text-black">
        <h2 className="font-bold text-2xl">Input Matriks :</h2>

        <div className="grid grid-cols-2 w-full gap-8">
          {/* input a */}
          <div className="p-2 space-y-3">
            <h3 className="font-bold text-xl">Matriks A :</h3>
            <div className="flex gap-2 justify-between">
              <div className="space-y-3">
                <div className="flex space-x-2 items-center">
                  <p> Jumlah Baris :</p>
                  <input
                    type="number"
                    value={numrowA}
                    onChange={(e) => setNumRowA(Number(e.target.value))}
                    className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
                  />
                </div>
                <div className="flex space-x-2 items-center">
                  <p> Jumlah kolom :</p>
                  <div className="border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                    2
                  </div>
                  <div className="border-2 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]/50">
                    3
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex space-x-2 items-center">
                  <p> Random Value :</p>
                  <div className="flex justify-center items-center border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                    <RefreshCcw size={16} />
                  </div>
                </div>
                <div className="flex space-x-2 items-center">
                  <p> Input File CSV :</p>
                  <div className="flex  justify-center item-center border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                    <Upload size={16} />
                  </div>
                </div>
              </div>
            </div>
            <InputMatrix
              matrix={matrixA}
              onChange={(newMatrix) => setMatrixA(newMatrix)}
              numCols={numcolsA}
              numRows={numrowA}
            />
          </div>

          {/* input b */}

          <div className="p-2 space-y-3">
            <h3 className="font-bold text-xl">Matriks B :</h3>
            <div className="flex gap-2 justify-between">
              <div className=" space-y-3">
                <div className="flex space-x-2 items-center">
                  <p> Jumlah baris :</p>
                  <BasicButon>hello</BasicButon>
                  <div className="border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                    2
                  </div>
                  <div className="border-2 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]/50">
                    3
                  </div>
                </div>
                <div className="flex space-x-2 items-center">
                  <p> Jumlah kolom :</p>
                  <input
                    type="number"
                    value={numcolsB}
                    onChange={(e) => setNumColsB(Number(e.target.value))}
                    className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex space-x-2 items-center">
                  <p> Random Value :</p>
                  <div className="flex justify-center items-center border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                    <RefreshCcw size={16} />
                  </div>
                </div>
                <div className="flex space-x-2 items-center">
                  <p> Input File CSV :</p>
                  <div className="flex  justify-center item-center border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                    <Upload size={16} />
                  </div>
                </div>
              </div>
            </div>
            <InputMatrix
              matrix={matrixB}
              onChange={(newMatrix) => setMatrixB(newMatrix)}
              numCols={numcolsB}
              numRows={numcolsA}
            />
          </div>
        </div>
      </div>

      {/* result */}
      <div className="w-full">
        <div className="flex ">
          <div className="bg-[#fae894] border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl z-10 relative top-1.25">
            Penjumlahan
          </div>
          <div className="bg-[#fae894] border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl">
            Pengurangan
          </div>
          <div className="bg-[#fae894] border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl">
            Perkalian
          </div>
          <div className="bg-[#fae894] border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl">
            Perkalian Skalar
          </div>
        </div>
        <div className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl rounded-tl-none  border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8  text-black">
          <h2 className="font-bold text-2xl">Result :</h2>
        </div>
      </div>
    </div>
  );
};

export default Tugas1bpage;
