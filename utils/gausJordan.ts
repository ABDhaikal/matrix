import { Matrix } from "@/types/matrix";

interface GaussJordanProcess {
  step: string;
  subProcess: string[];
  stepMatrix: Matrix;
  subResult: Matrix;
}

interface GaussJordanResult {
  result: Matrix;
  process: GaussJordanProcess[];
  error: string | null;
}

const validateDiagonal = (matrix: Matrix, size: number): boolean => {
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (i === j && matrix[i][j] === 0) {
        return false;
      }
      if (i !== j && matrix[i][j] !== 0) {
        return false;
      }
    }
  }
  return true;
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

export const GaussJordan = (
  coef: number[][],
  constant: number[][],
): GaussJordanResult => {
  const GaussJordanProcesses: GaussJordanProcess[] = [];
  // validate if its a square matrix
  const numRows = coef.length;
  const numCols = coef[0].length;
  if (numRows !== numCols) {
    return {
      result: [],
      process: [],
      error: "Matrix must be square",
    };
  }
  //   validate result matrix
  const numRowsResult = constant.length;
  const numColsResult = constant[0].length;
  if (numColsResult !== 1) {
    return {
      result: [],
      process: [],
      error: "Result matrix must have 1 column",
    };
  }
  if (numRowsResult !== numRows) {
    return {
      result: [],
      process: [],
      error:
        "Result matrix must have the same number of rows as the input matrix",
    };
  }
  validateDiagonal(coef, numCols);
  for (let i = 0; i < numCols; i++) {
    const GJprocess: GaussJordanProcess = {
      step: `Menghilangkan nilai kolom ke ${i + 1} menjadi 0 dari baris ${i + 1} ke bawah`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };
    for (let j = i; j < numRows; j++) {
      if (i !== j && coef[i][j] !== 0) {
        const multiplierA = -Number(coef[i][j]) / Number(coef[i][i]);
        const multiplierB = 1;
        coef[i] = rowElimination(coef[i], coef[j], multiplierA, multiplierB);
        constant[i] = rowElimination(
          constant[i],
          constant[j],
          multiplierA,
          multiplierB,
        );
        GJprocess.subProcess.push(
          ` (${multiplierA} × ${j + 1}) + (${multiplierB} × ${i + 1}) }`,
        );
      } else {
        GJprocess.subProcess.push(` `);
      }
    }
    GJprocess.stepMatrix = coef.map((row) => [...row]);
    GJprocess.subResult = constant.map((row) => [...row]);
    GaussJordanProcesses.push(GJprocess);
  }

  //   sekarang sisi kanan
  for (let i = numCols - 1; i >= 0; i--) {
    const GJprocess: GaussJordanProcess = {
      step: `menghilangkan nilai pada kolom ${i + 1} menjadi 0 dari baris ${i + 1} ke atas`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };
    for (let j = 0; j < i; j++) {
      if (coef[j][i] !== 0) {
        const multiplierA = -Number(coef[j][i]) / Number(coef[i][i]);
        const multiplierB = 1;
        coef[j] = rowElimination(coef[j], coef[i], multiplierA, multiplierB);
        constant[j] = rowElimination(
          constant[j],
          constant[i],
          multiplierA,
          multiplierB,
        );
        GJprocess.subProcess.push(
          ` (${multiplierA} × ${j + 1}) + (${multiplierB} × ${i + 1}) }`,
        );
      } else {
        GJprocess.subProcess.push(` `);
      }
    }
    GJprocess.stepMatrix = coef.map((row) => [...row]);
    GJprocess.subResult = constant.map((row) => [...row]);
    GaussJordanProcesses.push(GJprocess);
  }

  return {
    result: constant,
    process: GaussJordanProcesses,
    error: null,
  };
};
