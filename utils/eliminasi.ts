import { Matrix } from "@/types/matrix";

interface eliminasiInput {
  coef: number[][];
  constants: number[][];
}

interface eliminasiProcessStep {
  step: string;
  subProcess: string[];
  stepMatrix: Matrix;
  subResult: Matrix;
}

interface eliminasiResult {
  result: Matrix;
  process: eliminasiProcessStep[];
  error: string | null;
}

const DisplayingRule = (value: number, variable: number): string => {
  //   ubah nomor variabel menjadi huruf
  const variableName = String.fromCharCode(120 + variable); // 120 adalah kode ASCII untuk 'x'

  if (value === 0) {
    return "";
  } else if (value === 1) {
    return ` ${variableName}`;
  } else if (value === -1) {
    return ` -${variableName}`;
  } else if (value > 0) {
    return ` ${value}${variableName}`;
  } else {
    return ` -${-value}${variableName}`;
  }
};

const DisplayBaris = (value: number): string => {
  // ubah nomor variabel menjadi huruf mulai dari A
  const variableName = String.fromCharCode(65 + value); // 65 adalah kode ASCII untuk 'A'
  return `Baris ${variableName}`;
};

const rowElimination = (
  rowA: number[],
  rowB: number[],
  multiplierA: number,
  multiplierB: number,
) => {
  const resultRow: number[] = [];
  for (let i = 0; i < rowA.length; i++) {
    resultRow.push(rowA[i] * multiplierA + rowB[i] * multiplierB);
  }
  return resultRow;
};

export const eliminasi = (input: eliminasiInput): eliminasiResult => {
  const { coef, constants } = input;
  const n = coef.length;
  const steps: eliminasiProcessStep[] = [];

  // cek ukuran matriks harus kotak
  if (coef.some((row) => row.length !== n)) {
    return { result: [], process: [], error: "Matrix must be square" };
  }
  for (let i = 0; i < n; i++) {
    const stepDescription = `Eliminasi untuk variabel ${String.fromCharCode(120 + i)}`;
    const step: eliminasiProcessStep = {
      step: stepDescription,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };
    for (let j = i + 1; j < n; j++) {
      if (i !== j && coef[i][j] !== 0) {
        const multiplierA = -Number(coef[i][j]) / Number(coef[i][i]);
        const multiplierB = 1;
        coef[i] = rowElimination(coef[i], coef[j], multiplierA, multiplierB);
        constants[i] = rowElimination(
          constants[i],
          constants[j],
          multiplierA,
          multiplierB,
        );
        step.subProcess.push(
          ` (${multiplierA} × ${DisplayBaris(j)}) + (${multiplierB} × ${DisplayBaris(i)}) }`,
        );
      } else {
        step.subProcess.push(` `);
      }
    }
    steps.push(step);
  }

  //   back substitution (ntar benerinnya)
  for (let i = n - 1; i >= 0; i--) {
    let sum = constants[i][0];
    for (let j = i + 1; j < n; j++) {
      sum -= coef[i][j] * constants[j][0];
    }
    constants[i][0] = sum / coef[i][i];
  }
  return { result: coef, process: steps, error: null };
};
