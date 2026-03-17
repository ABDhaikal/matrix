import DisplayMatrix from "@/app/components/DisplayMatrix";
import { LaplaceExpansionResult } from "@/utils/laplaceExpansion";
import { FC } from "react";
import SubResultAccordion from "./SubResultAccordion";

interface DisplayProcessProps {
  result: LaplaceExpansionResult;
}

const DisplayProcess: FC<DisplayProcessProps> = ({ result }) => {
  if (result.mainMatrix.length === 0) return null;

  return (
    <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8  text-black">
      <h2 className="font-bold text-2xl ">Result :</h2>

      {/* error */}
      {result.error && (
        <p className="text-red-600 font-semibold">{result.error}</p>
      )}

      {!result.error && (
        <>
          {/* main matrix */}
          <div className="flex gap-2 items-center flex-wrap">
            <p className="text-xl">Matriks:</p>
            <DisplayMatrix matrix={result.mainMatrix as number[][]} />
          </div>

          {/* ekspansi tiap baris*/}
          {/* untuk dua kali dua  */}
          {result.mainMatrix.length === 2 && (
            <div className="space-y-2 w-full">
              <p className="text-xl">Proses :</p>
              <p className="pl-4 font-mono text-sm">
                {result.determinantCalculation}
              </p>
            </div>
          )}
          {result.mainMatrix.length > 2 &&
            result.multiplicativeFactors &&
            result.subMatrices && (
              <div className="space-y-2 w-full">
                <p className="text-xl">Ekspansi Laplace (baris pertama):</p>
                <div className="pl-4 flex gap-4 items-center flex-wrap">
                  {result.multiplicativeFactors.map((factor, i) => (
                    <div key={i} className="flex items-center gap-2">
                      {i > 0 && (
                        <span className="font-bold text-2xl">
                          {factor >= 0 ? "+" : "−"}
                        </span>
                      )}
                      <span className="font-mono text-sm">
                        {i > 0 ? Math.abs(factor) : factor} ×
                      </span>
                      <DisplayMatrix
                        matrix={result.subMatrices![i] as number[][]}
                      />
                    </div>
                  ))}
                </div>
                <p className="pl-4 font-mono text-sm">
                  = {result.determinantCalculation}
                </p>
              </div>
            )}

          {/* sub-results accordion */}
          {result.subresults && result.multiplicativeFactors && (
            <div className="space-y-2 w-full">
              <p className="text-xl">Sub-proses:</p>
              <div className="pl-4 space-y-2 w-full">
                {result.subresults.map((sub, i) => (
                  <SubResultAccordion
                    key={i}
                    result={sub}
                    factor={result.multiplicativeFactors![i]}
                    colIndex={i}
                  />
                ))}
              </div>
            </div>
          )}

          {/* determinant */}
          <div className="space-y-1">
            <p className="text-xl">Determinan:</p>
            <p className="pl-4 font-bold text-2xl font-mono">
              det = {result.determinant}
            </p>
          </div>
        </>
      )}
    </section>
  );
};

export default DisplayProcess;
