import { FC, useEffect, useState } from "react";
import { Matrix, MatrixResult } from "@/types/matrix";
import { perkalian } from "@/utils/Perkalian";
import DisplayMatrix from "../../components/DisplayMatrix";
import { toNumber } from "@/utils/stringToNumber";

interface MultiplicationMatrixProps {
  matrixA: Matrix;
  matrixB: Matrix;
  shouldProcess: boolean;
}

const MultiplicationMatrix: FC<MultiplicationMatrixProps> = ({
  matrixA,
  matrixB,
  shouldProcess,
}) => {
  const [result, setResult] = useState<Matrix>([]);
  const [procesResult, setProcesResult] = useState<Matrix>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (shouldProcess) {
      const numericMatrixA = matrixA.map((row) => row.map(toNumber));
      const numericMatrixB = matrixB.map((row) => row.map(toNumber));
      const { result, process, error } = perkalian(
        numericMatrixA,
        numericMatrixB,
      );
      setResult(result);
      setProcesResult(process);
      setError(error);
    } else {
      setResult([]);
      setProcesResult([]);
      setError(null);
    }
  }, [matrixA, matrixB, shouldProcess]);

  return (
    <div className="flex flex-col overflow-scroll no-scrollbar items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl rounded-tl-none  border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8  text-black">
      <h2 className="font-bold text-2xl">Result Perkalian:</h2>
      {error && <p className="text-red-500">{error}</p>}
      {!error && (
        <div className="flex flex-col space-y-4">
          <div className="pl-6 w-fit">
            <DisplayMatrix matrix={result} />
          </div>
          <h3 className="font-bold text-xl">Proses:</h3>
          <div className=" flex w-fit relative">
          <DisplayMatrix matrix={procesResult} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiplicationMatrix;
