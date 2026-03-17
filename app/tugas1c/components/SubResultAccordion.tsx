"use client";

import DisplayMatrix from "@/app/components/DisplayMatrix";
import { LaplaceExpansionResult } from "@/utils/laplaceExpansion";
import { FC, useState } from "react";

interface SubResultAccordionProps {
  result: LaplaceExpansionResult;
  factor: number;
  colIndex: number;
  depth?: number;
}

const SubResultAccordion: FC<SubResultAccordionProps> = ({
  result,
  factor,
  colIndex,
  depth = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const bgClass = depth % 2 === 0 ? "bg-[#dfa100]/20" : "bg-white/20";

  return (
    <div className="border-2 border-[#413014] rounded-xl w-full overflow-hidden">
      {/* accordion header */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 w-full p-3 bg-[#dfa100]/40 hover:bg-[#dfa100]/60 cursor-pointer text-left"
      >
        <span className="text-xs font-bold">{isOpen ? "▼" : "►"}</span>
        <span className="font-semibold text-sm">
          Kolom {colIndex + 1} — faktor: {factor}
        </span>
        <span className="ml-auto text-sm font-mono">
          det = {result.determinant}
        </span>
      </button>

      {isOpen && (
        <div className={`p-4 space-y-3 ${bgClass}`}>
          {/* main sub-matrix */}
          <div className="flex gap-2 items-center flex-wrap">
            <span className="text-sm font-semibold">Submatriks:</span>
            <DisplayMatrix matrix={result.mainMatrix as number[][]} />
          </div>

          {/* calculation string */}
          <div className="text-sm">
            <span className="font-semibold">Perhitungan: </span>
            <span className="font-mono">{result.determinantCalculation}</span>
          </div>

          {/* recursive sub-results */}
          {result.subresults &&
            result.multiplicativeFactors &&
            result.subresults.length > 0 && (
              <div className="space-y-2 w-full">
                <p className="text-sm font-semibold">Sub-proses:</p>
                <div className="pl-4 space-y-2 w-full">
                  {result.subresults.map((subresult, i) => (
                    <SubResultAccordion
                      key={i}
                      result={subresult}
                      factor={result.multiplicativeFactors![i]}
                      colIndex={i}
                      depth={depth + 1}
                    />
                  ))}
                </div>
              </div>
            )}
        </div>
      )}
    </div>
  );
};

export default SubResultAccordion;
