import { GaussJordanResult } from "@/utils/gausJordan";
import { FC } from "react";
import GausMatix from "./GausMatrix";
import GausStepProcessAcorr from "./GausStepProcessAcorr";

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
  const renderProcess = () => {
    return result.process.map((gaussProcess, i) => {
      // Ambil state sebelum step ini
      const matrixBefore =
        i === 0 ? matrixInput : result.process[i - 1].stepMatrix;
      const outputBefore =
        i === 0 ? matrixOutput : result.process[i - 1].subResult;

      return (
        <GausStepProcessAcorr
          key={i}
          matixInputBefore={matrixBefore}
          matixOutputBefore={outputBefore}
          gaussProcess={gaussProcess}
          stepnumber={i}
        />
      );
    });
  };

  return (
    <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30 shadow-[-8px_8px_0px_0px] p-8 text-black">
      <h2 className="font-bold text-2xl">Hasil Gauss Jordan:</h2>

      {result.error && (
        <p className="text-red-600 font-semibold text-lg">Error: {result.error}</p>
      )}

      {!result.error && (
        <>
          <div className="space-y-2 w-full">
            <p className="text-lg font-semibold">Input Awal:</p>
            <GausMatix matrixInput={matrixInput} matrixOutput={matrixOutput} />
          </div>

          <div className="space-y-2 w-full">
            <p className="text-lg font-semibold">Solusi Akhir (x):</p>
            <div className="flex gap-4 flex-wrap">
              {result.result.map((row, i) => (
                <div
                  key={i}
                  className="bg-[#dfa100]/50 p-2 rounded border border-[#413014]"
                >
                  <p className="font-mono font-semibold">
                    {String.fromCharCode(97 + i)} = {row[0]?.toFixed(4) || "0"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 w-full">
            <p className="text-lg font-semibold">Proses Eliminasi Langkah-demi-Langkah:</p>
            {renderProcess()}
          </div>
        </>
      )}
    </section>
  );
};

export default GausResult;
