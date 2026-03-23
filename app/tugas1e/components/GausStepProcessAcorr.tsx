"use client";

import { GaussJordanProcess } from "@/utils/gausJordan";
import { FC, useState } from "react";
import GausMatix from "./GausMatrix";

interface GausStepProcessAcorrProps {
  matixInputBefore: number[][];
  matixOutputBefore: number[][];
  gaussProcess: GaussJordanProcess;
  stepnumber: number;
}

const GausStepProcessAcorr: FC<GausStepProcessAcorrProps> = ({
  matixInputBefore,
  matixOutputBefore,
  gaussProcess,
  stepnumber,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const bgClass = stepnumber % 2 === 0 ? "bg-[#dfa100]/20" : "bg-white/20";

  return (
    <div className="border-2 border-[#413014] rounded-xl w-full overflow-hidden">
      {/* accordion header */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 w-full p-3 bg-[#dfa100]/40 hover:bg-[#dfa100]/60 cursor-pointer text-left"
      >
        <span className="text-xs font-bold">{isOpen ? "▼" : "►"}</span>
        <span className="font-semibold">Langkah {stepnumber + 1}</span>
        <span className="ml-auto text-sm font-mono">{gaussProcess.step}</span>
      </button>

      {isOpen && (
        <div className={`p-4 space-y-4 ${bgClass}`}>
          {/* Matriks Sebelum */}
          <div className="space-y-2">
            <p className="font-semibold">Matriks Sebelum:</p>
            <GausMatix
              className="ml-2"
              matrixInput={matixInputBefore}
              matrixOutput={matixOutputBefore}
            />
          </div>

          {/* Proses / Sub-Langkah */}
          <div className="space-y-2">
            <p className="font-semibold">Operasi Baris:</p>
            <div className="bg-white/40 p-3 rounded border border-[#413014] space-y-1">
              {gaussProcess.subProcess.length > 0 ? (
                gaussProcess.subProcess.map((sub, i) => (
                  <p key={i} className="font-mono text-sm">
                    • {sub}
                  </p>
                ))
              ) : (
                <p className="font-mono text-sm text-gray-600">
                  (Tidak ada operasi baris di langkah ini)
                </p>
              )}
            </div>
          </div>

          {/* Matriks Sesudah */}
          <div className="space-y-2">
            <p className="font-semibold">Matriks Sesudah:</p>
            <GausMatix
              className="ml-2"
              matrixInput={gaussProcess.stepMatrix}
              matrixOutput={gaussProcess.subResult}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GausStepProcessAcorr;
