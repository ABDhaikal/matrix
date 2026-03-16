import { FC, useEffect, useState } from "react";
import { Matrix, MatrixResult } from "@/types/matrix";
import { perkalianScalar } from "@/utils/PerkalianSkalar";
import DisplayMatrix from "../../components/DisplayMatrix";
import { toNumber } from "@/utils/stringToNumber";

interface ScalarMultiplicationMatrixProps {
  matrixA: Matrix;
  scalar: string;
  shouldProcess: boolean;
}

const ScalarMultiplicationMatrix: FC<ScalarMultiplicationMatrixProps> = ({
  matrixA,
  scalar,
  shouldProcess,
}) => {
  const [result, setResult] = useState<Matrix>([]);
  const [procesResult, setProcesResult] = useState<Matrix>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (shouldProcess) {
      const numericMatrixA = matrixA.map((row) => row.map(toNumber));
      const numericScalar = toNumber(scalar);
      const { result, process, error } = perkalianScalar(
        numericMatrixA,
        numericScalar,
      );
      setResult(result);
      setProcesResult(process);
      setError(error);
    } else {
      setResult([]);
      setProcesResult([]);
      setError(null);
    }
  }, [matrixA, scalar, toNumber, shouldProcess]);

  return (
    <div className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl rounded-tl-none  border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8  text-black">
      <h2 className="font-bold text-2xl">Result Perkalian Skalar:</h2>
      {error && <p className="text-red-500">{error}</p>}
      {!error && (
        <div className="flex flex-col space-y-4">
          <DisplayMatrix matrix={result} />
          <h3 className="font-bold text-xl">Proses:</h3>
          <DisplayMatrix matrix={procesResult} />
        </div>
      )}
    </div>
  );
};

export default ScalarMultiplicationMatrix;
