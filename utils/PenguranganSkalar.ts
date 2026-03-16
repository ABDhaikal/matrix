import { Matrix, MatrixResult } from "@/types/matrix";

export const penguranganMatrix = (A: Matrix, B: Matrix): MatrixResult => {
  const result: Matrix = Array(A.length)
    .fill(0)
    .map(() => Array(A[0].length).fill(0));
  const process: Matrix = Array(A.length)
    .fill(0)
    .map(() => Array(A[0].length).fill(0));
  const numRowsA = A.length;
  const numColsA = A[0].length;
  const numRowsB = B.length;
  const numColsB = B[0].length;
  if (numRowsA !== numRowsB || numColsA !== numColsB) {
    return { result: [], process: [], error: "Incompatible matrix dimensions" };
  }

  //   Pengurangan matriks

  for (let i = 0; i < numRowsA; i += 1) {
    for (let j = 0; j < numColsA; j += 1) {
      result[i][j] = Number(A[i][j]) - Number(B[i][j]);
      process[i][j] = `${A[i][j]} - ${B[i][j]} = ${result[i][j]}`;
    }
  }

  return { result, process, error: null };
};
