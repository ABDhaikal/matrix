import { GaussJordanResult } from "@/utils/gausJordan";
import { FC } from "react";
import GausMatix from "./GausMatrix";

interface GausMatrixProps {
  matrixInput: number[][];
  matrixOutput: number[][];
  result: GaussJordanResult;
}

const GausResult: FC<GausMatrixProps> = ({
  result,
  matrixInput,
  matrixOutput,
}) => {
  return (
    <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30 shadow-[-8px_8px_0px_0px] p-8 text-black">
      <h2 className="font-bold text-2xl">Hasil Gauss Jordan:</h2>
      <GausMatix matrixInput={matrixInput} matrixOutput={matrixOutput} />
    </section>
  );
};

export default GausResult;
