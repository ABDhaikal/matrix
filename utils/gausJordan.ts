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

const cloneMatrix = (matrix: number[][]): number[][] =>
  matrix.map((row) => [...row]);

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

const normalizeAllDiagonal = (
  matrix: number[][],
  output: number[][],
  label: string,
): GaussJordanProcess | { error: string } => {
  const process: GaussJordanProcess = {
    step: `Normalisasi seluruh diagonal (${label})`,
    subProcess: [],
    stepMatrix: [],
    subResult: [],
  };

  for (let i = 0; i < matrix.length; i++) {
    const divisor = Number(matrix[i][i]);
    if (divisor === 0) {
      return {
        error: `Elemen diagonal baris ${i + 1} bernilai 0, tidak bisa normalisasi`,
      };
    }

    matrix[i] = matrix[i].map((value) => value / divisor);
    output[i] = output[i].map((value) => value / divisor);
    process.subProcess.push(`Baris ${i + 1} dibagi ${divisor}`);
  }

  process.stepMatrix = cloneMatrix(matrix);
  process.subResult = cloneMatrix(output);
  return process;
};

export const GaussJordan = (
  inputM: number[][],
  OutputM: number[][],
): GaussJordanResult => {
  const processes: GaussJordanProcess[] = [];
  const A = cloneMatrix(inputM);
  const b = cloneMatrix(OutputM);

  const numRows = A.length;
  if (numRows === 0) {
    return {
      result: [],
      process: [],
      error: "Matrix input tidak boleh kosong",
    };
  }

  const numCols = A[0].length;
  if (numRows !== numCols) {
    return {
      result: [],
      process: [],
      error: "Matrix harus kotak",
    };
  }

  if (b.length !== numRows) {
    return {
      result: [],
      process: [],
      error: "panjang matrix result harus sama dengan panjang matrix input",
    };
  }

  if (b[0]?.length !== 1) {
    return {
      result: [],
      process: [],
      error: `matrix result harus memiliki satu kolom (bentuknya harus n x 1)`,
    };
  }

  // const pivotProcess: GaussJordanProcess = {
  //   step: "Mengurutkan pivot dengan partial pivoting",
  //   subProcess: [],
  //   stepMatrix: cloneMatrix(A),
  //   subResult: cloneMatrix(b),
  // };

  // for (let i = 0; i < numCols; i++) {
  //   let maxRow = i;
  //   for (let j = i + 1; j < numRows; j++) {
  //     if (Math.abs(A[j][i]) > Math.abs(A[maxRow][i])) {
  //       maxRow = j;
  //     }
  //   }

  //   if (maxRow !== i) {
  //     [A[i], A[maxRow]] = [A[maxRow], A[i]];
  //     [b[i], b[maxRow]] = [b[maxRow], b[i]];
  //     pivotProcess.subProcess.push(`Menukar baris ${i + 1} dengan baris ${maxRow + 1}`);
  //   }

  //   if (A[i][i] === 0) {
  //     return {
  //       result: [],
  //       process: [...processes, pivotProcess],
  //       error: `Pivot kolom ${i + 1} bernilai 0, tidak bisa eliminasi`,
  //     };
  //   }
  // }

  // pivotProcess.stepMatrix = cloneMatrix(A);
  // pivotProcess.subResult = cloneMatrix(b);
  // processes.push(pivotProcess);

  // mengurutkan baris agar diagonal utama tidak ada yang 0 (pivoting)
  for (let i = 0; i < numCols; i++) {
    if (A[i][i] === 0) {
      let swapRow = -1;
      for (let j = i + 1; j < numRows; j++) {
        if (A[j][i] !== 0) {
          swapRow = j;
          break;
        }
      }

      if (swapRow === -1) {
        return {
          result: [],
          process: processes,
          error: `Pivot kolom ${i + 1} bernilai 0, tidak bisa eliminasi`,
        };
      }
      const matrixPivot = cloneMatrix(A);
      const outputPivot = cloneMatrix(b);

      [matrixPivot[i], matrixPivot[swapRow]] = [
        matrixPivot[swapRow],
        matrixPivot[i],
      ];
      [outputPivot[i], outputPivot[swapRow]] = [
        outputPivot[swapRow],
        outputPivot[i],
      ];

      // [A[i], A[swapRow]] = [A[swapRow], A[i]];
      // [b[i], b[swapRow]] = [b[swapRow], b[i]];
      processes.push({
        step: `Menukar baris ${i + 1} dengan baris ${swapRow + 1} untuk menghindari pivot 0`,
        subProcess: [`Menukar baris ${i + 1} dengan baris ${swapRow + 1}`],
        stepMatrix: cloneMatrix(A),
        subResult: cloneMatrix(b),
      });
    }
  }

  // Eliminasi ke bawah per kolom + normalisasi seluruh diagonal setiap langkah
  for (let i = 0; i < numCols; i++) {
    const stepProcess: GaussJordanProcess = {
      step: `Eliminasi ke bawah kolom ${i + 1}`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };

    const multiplierA = Number(A[i][i]);
    for (let j = i + 1; j < numRows; j++) {
      if (A[j][i] !== 0) {
        const multiplierB = -Number(A[j][i]);
        A[j] = rowElimination(A[j], A[i], multiplierA, multiplierB);
        b[j] = rowElimination(b[j], b[i], multiplierA, multiplierB);
        stepProcess.subProcess.push(
          `Baris ${j + 1} baru: (${multiplierA} × baris ${j + 1}) + (${multiplierB} × baris ${i + 1})`,
        );
      } else {
        stepProcess.subProcess.push(`Baris ${j + 1} tidak berubah`);
      }
    }

    stepProcess.stepMatrix = cloneMatrix(A);
    stepProcess.subResult = cloneMatrix(b);
    processes.push(stepProcess);

    const normProcess = normalizeAllDiagonal(
      A,
      b,
      `setelah eliminasi bawah kolom ${i + 1}`,
    );
    if ("error" in normProcess) {
      return {
        result: [],
        process: processes,
        error: normProcess.error,
      };
    }
    processes.push(normProcess);
  }

  // Eliminasi ke atas per kolom + normalisasi seluruh diagonal setiap langkah
  for (let i = numCols - 1; i > 0; i--) {
    const stepProcess: GaussJordanProcess = {
      step: `Eliminasi ke atas kolom ${i + 1}`,
      subProcess: [],
      stepMatrix: [],
      subResult: [],
    };

    const multiplierA = Number(A[i][i]);
    for (let j = 0; j < i; j++) {
      if (A[j][i] !== 0) {
        const multiplierB = -Number(A[j][i]);
        A[j] = rowElimination(A[j], A[i], multiplierA, multiplierB);
        b[j] = rowElimination(b[j], b[i], multiplierA, multiplierB);
        stepProcess.subProcess.push(
          `Baris ${j + 1} baru: (${multiplierA} × baris ${j + 1}) + (${multiplierB} × baris ${i + 1})`,
        );
      } else {
        stepProcess.subProcess.push(`Baris ${j + 1} tidak berubah`);
      }
    }

    stepProcess.stepMatrix = cloneMatrix(A);
    stepProcess.subResult = cloneMatrix(b);
    processes.push(stepProcess);

    const normProcess = normalizeAllDiagonal(
      A,
      b,
      `setelah eliminasi atas kolom ${i + 1}`,
    );
    if ("error" in normProcess) {
      return {
        result: [],
        process: processes,
        error: normProcess.error,
      };
    }
    processes.push(normProcess);
  }

  return {
    result: b,
    process: processes,
    error: null,
  };
};
