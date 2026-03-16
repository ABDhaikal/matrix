import { Matrix, MatrixResult } from "@/types/matrix";

export const perkalian = (A: Matrix, B: Matrix): MatrixResult => {
  const result: Matrix = Array(A.length)
    .fill(0)
    .map(() => Array(B[0].length).fill(0));
  const process: Matrix = Array(A.length)
    .fill("")
    .map(() => Array(B[0].length).fill(""));
  const numRowsA = A.length;
  const numColsA = A[0].length;
  const numRowsB = B.length;
  const numColsB = B[0].length;
  if (numColsA !== numRowsB) {
    return { result: [], process: [], error: "Incompatible matrix dimensions" };
  }

  //   Perkalian matriks

  for (let i = 0; i < numRowsA; i += 1) {
    for (let j = 0; j < numColsB; j += 1) {
      let sum = 0;
      for (let k = 0; k < numColsA; k += 1) {
        sum += Number(A[i][k]) * Number(B[k][j]);
      }
      result[i][j] = sum;
    }
  }

  for (let i = 0; i < numRowsA; i += 1) {
    for (let j = 0; j < numColsB; j += 1) {
      for (let k = 0; k < numColsA; k += 1) {
        process[i][j] +=
          `(${A[i][k]} × ${B[k][j]}) ${k < numColsA - 1 ? " + " : ""}`;
      }
    }
  }

  return { result, process, error: null };
};
