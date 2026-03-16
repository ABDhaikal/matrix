import { Matrix, MatrixResult } from "@/types/matrix";

export const perkalianScalar = (A: Matrix, scalar: number): MatrixResult => {
  const result: Matrix = Array(A.length)
    .fill(0)
    .map(() => Array(A[0].length).fill(0));
  const process: Matrix = Array(A.length)
    .fill(0)
    .map(() => Array(A[0].length).fill(0));
  const numRowsA = A.length;
  const numColsA = A[0].length;

  //   Perkalian skalar matriks

  for (let i = 0; i < numRowsA; i += 1) {
    for (let j = 0; j < numColsA; j += 1) {
      result[i][j] = Number(A[i][j]) * scalar;
      process[i][j] = `${A[i][j]} × ${scalar} = ${result[i][j]}`;
    }
  }

  return { result, process, error: null };
};
