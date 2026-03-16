"use client";

import { Matrix } from "@/types/matrix";
import { useEffect, useState } from "react";
import BasicButon from "../components/BasicButon";
import InputMatrix from "../components/InputMatrix";
import RandomButton from "../components/RandomButton";
import UploadCSVMatrixButton from "../components/UploadCSVMatrixButton";
import AdditionMatrix from "./components/AdditionMatrix";
import MultiplicationMatrix from "./components/MultiplicationMatrix";
import ScalarMultiplicationMatrix from "./components/ScalarMultiplicationMatrix";
import Soal1b from "./components/Soal1b";
import SubtractionMatrix from "./components/SubtractionMatrix";

type OperationType =
  | "penjumlahan"
  | "pengurangan"
  | "perkalian"
  | "perkalianSkalar";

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
  const [selectedOperation, setSelectedOperation] =
    useState<OperationType>("penjumlahan");
  const [shouldProcess, setShouldProcess] = useState(false);

  useEffect(() => {
    setMatrixA(Array.from({ length: numrowA }, () => Array(numcolsA).fill("")));
    if (selectedOperation !== "perkalianSkalar") {
      setMatrixB(
        Array.from({ length: numcolsA }, () => Array(numcolsB).fill("")),
      );
    }
    setShouldProcess(false); // Reset when inputs change
  }, [numrowA, numcolsA, numcolsB]);

  const handleProcess = () => {
    // Validate dimensions
    if (numrowA <= 0 || numcolsA <= 0) {
      alert("Ukuran Matriks A harus lebih dari 0");
      return;
    }
    if (
      selectedOperation !== "perkalianSkalar" &&
      (numcolsB <= 0 || numcolsA <= 0)
    ) {
      alert("Ukuran Matriks B harus lebih dari 0");
      return;
    }
    setShouldProcess(true);
  };

  const renderOperationComponent = () => {
    if (!shouldProcess)
      return (
        <div className="flex items-center justify-center w-full h-64 bg-[#fae894] border-5 rounded-4xl rounded-tl-none  border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8  text-black">
          <p className="text-xl font-bold">
            Klik "Process" untuk melihat hasil
          </p>
        </div>
      );

    switch (selectedOperation) {
      case "penjumlahan":
        return (
          <AdditionMatrix
            matrixA={matrixA}
            matrixB={matrixB}
            shouldProcess={shouldProcess}
          />
        );
      case "pengurangan":
        return (
          <SubtractionMatrix
            matrixA={matrixA}
            matrixB={matrixB}
            shouldProcess={shouldProcess}
          />
        );
      case "perkalian":
        return (
          <MultiplicationMatrix
            matrixA={matrixA}
            matrixB={matrixB}
            shouldProcess={shouldProcess}
          />
        );
      case "perkalianSkalar":
        return (
          <ScalarMultiplicationMatrix
            matrixA={matrixA}
            scalar={scalarInput}
            shouldProcess={shouldProcess}
          />
        );
      default:
        return null;
    }
  };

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
                    min={1}
                    value={numrowA}
                    onChange={(e) => setNumRowA(parseInt(e.target.value))}
                    className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
                  />
                </div>
                <div className="flex space-x-2 items-center">
                  <p> Jumlah kolom :</p>
                  <input
                    type="number"
                    min={1}
                    value={numcolsA}
                    onChange={(e) => setNumColsA(parseInt(e.target.value))}
                    className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex space-x-2 items-center">
                  <p> Random Value :</p>
                  <RandomButton
                    sizeCol={numcolsA}
                    sizeRow={numrowA}
                    onMatrixGenerated={(matrix) => setMatrixA(matrix)}
                    onClick={() => {}}
                  />
                </div>
                <div className="flex space-x-2 items-center">
                  <p> Input File CSV :</p>
                  <UploadCSVMatrixButton
                    onMatrixInput={(matrix) => {
                      setMatrixA(matrix);
                      setNumRowA(matrix.length);
                      setNumColsA(matrix[0]?.length || 0);
                    }}
                    sizeCol={numcolsA}
                    sizeRow={numrowA}
                    canChangeSize={true}
                    mustSquare={false}
                  />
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
          {selectedOperation !== "perkalianSkalar" ? (
            <div className="p-2 space-y-3">
              <h3 className="font-bold text-xl">Matriks B :</h3>
              <div className="flex gap-2 justify-between">
                <div className=" space-y-3">
                  <div className="flex space-x-2 items-center">
                    <p> Jumlah baris :</p>
                    <div className="border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]">
                      {numcolsA}
                    </div>
                  </div>
                  <div className="flex space-x-2 items-center">
                    <p> Jumlah kolom :</p>
                    <input
                      type="number"
                      value={numcolsB}
                      min={1}
                      onChange={(e) => setNumColsB(parseInt(e.target.value))}
                      className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex space-x-2 items-center">
                    <p> Random Value :</p>
                    <RandomButton
                      sizeCol={numcolsB}
                      sizeRow={numcolsA}
                      onMatrixGenerated={(matrix) => setMatrixB(matrix)}
                    />
                  </div>
                  <div className="flex space-x-2 items-center">
                    <p> Input File CSV :</p>
                    <UploadCSVMatrixButton
                      onMatrixInput={(matrix) => {
                        setMatrixB(matrix);
                        setNumColsB(matrix[0]?.length || 0);
                      }}
                      sizeCol={numcolsB}
                      sizeRow={numcolsA}
                      canChangeSize={false}
                      mustSquare={false}
                    />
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
          ) : (
            <div className="p-2 space-y-3">
              <h3 className="font-bold text-xl">Scalar :</h3>
              <input
                type="number"
                value={scalarInput}
                onChange={(e) => setScalarInput(e.target.value)}
                className="bg-[#dfa100]/50   [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [-moz-appearance:textfield] border-2 border-[#413014] rounded-md p-1 w-24 text-center"
              />
            </div>
          )}
        </div>
        <div className="flex w-full items-center justify-center">
          <BasicButon onclick={handleProcess} className="text-xl w-fit">
            Process
          </BasicButon>
        </div>
      </div>

      {/* result */}
      {/* {renderOperationComponent()} */}
      <div className="w-full">
        <div className="flex ">
          <button
            onClick={() => {
              setSelectedOperation("penjumlahan");
              setShouldProcess(false);
            }}
            className={`bg-[#fae894] hover:cursor-pointer border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl z-10 relative ${selectedOperation === "penjumlahan" ? "top-1.25" : ""}`}
          >
            Penjumlahan
          </button>
          <button
            onClick={() => {
              setSelectedOperation("pengurangan");
              setShouldProcess(false);
            }}
            className={`bg-[#fae894] hover:cursor-pointer border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl z-10 relative ${selectedOperation === "pengurangan" ? "top-1.25" : ""}`}
          >
            Pengurangan
          </button>
          <button
            onClick={() => {
              setSelectedOperation("perkalian");
              setShouldProcess(false);
            }}
            className={`bg-[#fae894] hover:cursor-pointer border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl z-10 relative ${selectedOperation === "perkalian" ? "top-1.25" : ""}`}
          >
            Perkalian
          </button>
          <button
            onClick={() => {
              setSelectedOperation("perkalianSkalar");
              setShouldProcess(false);
            }}
            className={`bg-[#fae894] hover:cursor-pointer border-5 border-[#413014] p-4 text-black border-b-0 rounded-t-2xl z-10 relative ${selectedOperation === "perkalianSkalar" ? "top-1.25" : ""}`}
          >
            Perkalian Skalar
          </button>
        </div>
        {renderOperationComponent()}
      </div>
    </div>
  );
};

export default Tugas1bpage;
