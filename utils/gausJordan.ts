import { Matrix } from "@/types/matrix";

export interface GaussJordanProcess {
  step: string;
  subProcess: string[];
  stepMatrix: Matrix;
  subResult: Matrix;
}

export interface GaussJordanResult {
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
  inputM: number[][],
  OutputM: number[][],
): GaussJordanResult => {
  const GaussJordanProcesses: GaussJordanProcess[] = [];
  // validate if its a square matrix
  const numRows = inputM.length;
  const numCols = inputM[0].length;
  if (numRows !== numCols) {
    return {
      result: [],
      process: [],
      error: "Matrix must be square",
    };
  }
  //   validate result matrix
  const numRowsResult = OutputM.length;
  const numColsResult = OutputM[0].length;
  if (numColsResult !== 1) {
    return {
      result: [],
      process: [],
      error:
        "Result matrix must have 1 column" +
        ` (found ${numColsResult} columns)`,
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
  validateDiagonal(inputM, numCols);
  for (let i = 0; i < numCols; i++) {
    const GJprocess: GaussJordanProcess = {
      step: `Menghilangkan nilai kolom ke ${i + 1} menjadi 0 dari baris ${i + 1} ke bawah`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };
    for (let j = i; j < numRows; j++) {
      if (i !== j && inputM[i][j] !== 0) {
        const multiplierA = Number(inputM[i][j]);
        const multiplierB = -Number(inputM[i][i]);
        inputM[i] = rowElimination(
          inputM[i],
          inputM[j],
          multiplierA,
          multiplierB,
        );
        OutputM[i] = rowElimination(
          OutputM[i],
          OutputM[j],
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
    GJprocess.stepMatrix = inputM.map((row) => [...row]);
    GJprocess.subResult = OutputM.map((row) => [...row]);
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
      if (inputM[j][i] !== 0) {
        const multiplierA = Number(inputM[j][i]);
        const multiplierB = -Number(inputM[i][i]);
        inputM[j] = rowElimination(
          inputM[j],
          inputM[i],
          multiplierA,
          multiplierB,
        );
        OutputM[j] = rowElimination(
          OutputM[j],
          OutputM[i],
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
    GJprocess.stepMatrix = inputM.map((row) => [...row]);
    GJprocess.subResult = OutputM.map((row) => [...row]);
    GaussJordanProcesses.push(GJprocess);
  }

  return {
    result: OutputM,
    process: GaussJordanProcesses,
    error: null,
  };
};
