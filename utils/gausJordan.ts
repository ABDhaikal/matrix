import { Matrix } from "@/types/matrix";

export interface GaussJordanProcess {
  step: string;
  subProcess: string[];
  stepMatrix: number[][];
  subResult: number[][];
}

export interface GaussJordanResult {
  result: number[][];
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
  // mengurutkan pivot
  const GJpivotProcess: GaussJordanProcess = {
    step: "Mengurutkan pivot dengan partial pivoting",
    subProcess: [],
    stepMatrix: inputM.map((row) => [...row]),
    subResult: OutputM.map((row) => [...row]),
  };
  for (let i = 0; i < numCols; i++) {
    let maxRow = i;
    for (let j = i + 1; j < numRows; j++) {
      if (Math.abs(inputM[j][i]) > Math.abs(inputM[maxRow][i])) {
        maxRow = j;
      }
    }
    if (maxRow !== i) {
      GJpivotProcess.subProcess.push(
        `Menukar baris ${i + 1} dengan baris ${maxRow + 1} karena nilai absolut pada kolom ${i + 1} lebih besar`,
      );
      const tempInputRow = inputM[i];
      const tempOutputRow = OutputM[i];
      inputM[i] = inputM[maxRow];
      OutputM[i] = OutputM[maxRow];
      inputM[maxRow] = tempInputRow;
      OutputM[maxRow] = tempOutputRow;
    }
  }
  GJpivotProcess.stepMatrix = inputM.map((row) => [...row]);
  GJpivotProcess.subResult = OutputM.map((row) => [...row]);
  GaussJordanProcesses.push(GJpivotProcess);

  for (let i = 0; i < numCols; i++) {
    const GJprocess: GaussJordanProcess = {
      step: `Menghilangkan nilai kolom ke ${i + 1} menjadi 0 dari baris ${i + 1} ke bawah`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };
    for (let j = i; j < numRows; j++) {
      const multiplierA = Number(inputM[i][i]);
      if (i !== j && inputM[i][j] !== 0) {
        const multiplierB = -Number(inputM[j][i]);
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
          ` baris ${j + 1} baru : (${multiplierA} × baris ${j + 1}) + (${multiplierB} × baris ${i + 1}) }`,
        );
      } else {
        GJprocess.subProcess.push(`baris ${j + 1} tidak berubah `);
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
    const multiplierA = Number(inputM[i][i]);
    for (let j = 0; j < i; j++) {
      if (inputM[j][i] !== 0) {
        const multiplierB = -Number(inputM[j][i]);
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
          ` baris ${j + 1} baru : (${multiplierA} × baris ${j + 1}) + (${multiplierB} × baris ${i + 1}) }`,
        );
      } else {
        GJprocess.subProcess.push(` `);
      }
    }
    GJprocess.stepMatrix = inputM.map((row) => [...row]);
    GJprocess.subResult = OutputM.map((row) => [...row]);
    GaussJordanProcesses.push(GJprocess);
  }


  //   normalisasi diagonal menjadi 1
  for (let i = 0; i < numCols; i++) {
    const GJprocess: GaussJordanProcess = {
      step: `Menormalisasi baris ${i + 1} dengan membagi dengan elemen diagonal ${inputM[i][i]}`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };
    const divisor = Number(inputM[i][i]);
    for (let j = 0; j < numRows; j++) {
      inputM[j] = inputM[j].map((value) => value / divisor);
      OutputM[j] = OutputM[j].map((value) => value / divisor);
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
