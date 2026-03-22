import DisplayMatrix from "@/app/components/DisplayMatrix";
import { carmerRulesResult } from "@/utils/carmersRule";
import { FC } from "react";

interface DisplayCarmersResultProps {
  result: carmerRulesResult;
}

const DisplayCarmersResult: FC<DisplayCarmersResultProps> = ({ result }) => {
  const variableNames = result.denuminator[0]?.map((_, i) =>
    String.fromCharCode(97 + i),
  );

  return (
    <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30 shadow-[-8px_8px_0px_0px] p-8 text-black">
      <h2 className="font-bold text-2xl">Hasil Cramer:</h2>

      <div className="space-y-1 flex flex-col">
        <p className="text-lg font-semibold">Matriks koefisien A:</p>
        <DisplayMatrix matrix={result.denuminator} />
      </div>

      <div className="space-y-1">
        <p className="text-lg font-semibold">Determinan utama:</p>
        <p className="font-mono">det(A) = {result.denumeratorDeterminant}</p>
      </div>

      <p className="font-semibold">{result.details}</p>

      <div className="w-full space-y-2">
        {result.numerators.map((numerator, i) => (
          <details
            key={i}
            className="flex  flex-col w-full rounded-xl border-2 border-[#413014] bg-[#dfa100]/25 open:bg-[#dfa100]/35"
          >
            <summary className="cursor-pointer p-3 font-semibold justify-between flex items-center space-y-2">
              Variabel {variableNames?.[i] ?? `x${i + 1}`} , det(A{i + 1}) ={" "}
              {result.numeratorDeterminants[i]}
              {result.denumeratorDeterminant !== 0 && (
                <span className="font-mono">
                  {" "}
                  {variableNames?.[i] ?? `x${i + 1}`} = {result.solutions[i]}
                </span>
              )}
            </summary>

            <div className="px-3 pb-3 space-y-3">
              <div className="space-y-2">
                <div className="space-y-1 flex gap-2 flex-col">
                  <p className="font-semibold">Matriks A{i + 1}:</p>
                  <div className="w-fit">
                    <DisplayMatrix matrix={numerator} />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-semibold">
                    Penggantian elemen kolom ke-{i + 1}:
                  </p>
                  <div className="space-y-1">
                    {result.denuminator.map((row, rowIndex) => (
                      <p key={rowIndex} className="font-mono text-sm break-all">
                        Baris {rowIndex + 1}: a{rowIndex + 1},{i + 1} = {row[i]}{" "}
                        diganti b{rowIndex + 1} = {numerator[rowIndex][i]}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="font-mono text-sm">
                {result.denumeratorDeterminant === 0 ? (
                  <div>
                    <p>
                      {" "}
                      determinan matrix A{i + 1} ={" "}
                      {result.numeratorDeterminants[i]}{" "}
                    </p>
                    <p className="text-center">
                      x{i + 1} tidak dapat dihitung dengan pembagian karena
                      det(A) = 0.
                    </p>
                  </div>
                ) : (
                  <p className=" text-center">
                    {variableNames?.[i] ?? `x${i + 1}`} = det(A{i + 1}) / det(A)
                    = {result.numeratorDeterminants[i]} /{" "}
                    {result.denumeratorDeterminant} = {result.solutions[i]}
                  </p>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default DisplayCarmersResult;
