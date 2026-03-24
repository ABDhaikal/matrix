import DisplayMatrix from "@/app/components/DisplayMatrix";
import { EliminasiResult } from "@/utils/eliminasi";
import { FC } from "react";
import DisplayPersamaan from "./DisplayPersamaan";
import { ArrowRight } from "lucide-react";

interface DisplayEliminasiProps {
  result: EliminasiResult;
}

const DisplayEliminasi: FC<DisplayEliminasiProps> = ({ result }) => {
  if (result.error) {
    return (
      <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30 shadow-[-8px_8px_0px_0px] p-8 text-black">
        <h2 className="font-bold text-2xl">Hasil Eliminasi:</h2>
        <p className="text-red-600 font-semibold">Error: {result.error}</p>
      </section>
    );
  }

  return (
    <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30 shadow-[-8px_8px_0px_0px] p-8 text-black">
      <h2 className="font-bold text-2xl">Hasil Eliminasi:</h2>
      <div className="flex gap-2">
        {result.solutions.map((row, i) => (
          <div
            key={i}
            className="bg-[#dfa100]/50 p-2 rounded border border-[#413014]"
          >
            <p className="font-mono font-semibold">
              {String.fromCharCode(120 + i)} = {row?.toFixed(4) || "0"}
            </p>
          </div>
        ))}
      </div>

      {result.steps.length > 0 && (
        <div className="w-full">
          <h3 className="font-bold text-2xl mb-2">Langkah Eliminasi:</h3>
          {result.steps.map((step, i) => (
            <div
              key={i}
              className="bg-[#f9e9ad]  p-4 rounded border border-[#413014] mb-4"
            >
              <p className="font-bold mb-2 text-xl">{step.description}</p>
              <div className="grid grid-cols-3 gap-4 grow">
                <div>
                  <p className="font-semibold">Sebelum Eliminasi:</p>
                  <DisplayPersamaan
                    coefficients={step.coeffBefore}
                    constants={step.constantsBefore}
                  />
                </div>

                <div className="flex flex-col grow border-x border-black px-4">
                  <p className="font-semibold">Proses Eliminasi:</p>
                  {step.processed &&
                    step.processed.map((row, j) => (
                      <p key={j} className="font-mono text-sm">
                        {row}
                      </p>
                    ))}
                </div>

                <div className="grow">
                  <p className="font-semibold">Setelah Eliminasi:</p>
                  <DisplayPersamaan
                    coefficients={step.coeff}
                    constants={step.constants}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default DisplayEliminasi;
