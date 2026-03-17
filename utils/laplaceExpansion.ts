import { Matrix } from "@/types/matrix";

export interface LaplaceExpansionResult {
  mainMatrix: Matrix;
  multiplicativeFactors: number[] | null;
  subMatrices: Matrix[] | null;
  subresults: LaplaceExpansionResult[] | null;
  determinant: number;
  determinantCalculation: string;
  error: string | null;
}

export const laplaceExpansion = (matrix: Matrix): LaplaceExpansionResult => {
  const colLength = matrix.length;
  const rowLength = matrix[0].length;

  // check if the matrix is square
  if (colLength !== rowLength) {
    return {
      mainMatrix: matrix,
      multiplicativeFactors: [],
      subMatrices: null,
      subresults: [],
      determinant: 0,
      determinantCalculation: "",
      error: "Matrix harus berbentuk kotak",
    };
  }

  // case 1x1 matrix
  if (colLength === 1) {
    const determinant = Number(matrix[0][0]);
    const determinantCalculation = `${matrix[0][0]} = ${determinant}`;
    return {
      mainMatrix: matrix,
      multiplicativeFactors: null,
      subMatrices: null,
      subresults: null,
      determinant,
      determinantCalculation,
      error: null,
    };
  }

  // base case for 2x2 matrix
  if (colLength === 2) {
    const determinant =
      Number(matrix[0][0]) * Number(matrix[1][1]) -
      Number(matrix[0][1]) * Number(matrix[1][0]);
    const determinantCalculation = `(${matrix[0][0]} × ${matrix[1][1]}) - (${matrix[0][1]} × ${matrix[1][0]}) = ${determinant}`;
    return {
      mainMatrix: matrix,
      multiplicativeFactors: null,
      subMatrices: null,
      subresults: null,
      determinant,
      determinantCalculation,
      error: null,
    };
  }

  const multiplicativeFactors: number[] = [];
  const subMatrices: Matrix[] = [];
  const subresults: LaplaceExpansionResult[] = [];

  // nyari faktor perkalian untuk setiap elemen di baris pertama
  for (let col = 0; col < rowLength; col++) {
    // nilai faktor negatif untuk elemen di posisi ganjil (1, 3, 5, ...)
    const factor = Number(matrix[0][col]) * (col % 2 === 0 ? 1 : -1);
    multiplicativeFactors.push(factor);
    // buat submatriks dengan menghilangkan baris pertama dan kolom ke-col
    const subMatrix: Matrix = [];
    for (let i = 1; i < colLength; i++) {
      const row: number[] = [];
      for (let j = 0; j < rowLength; j++) {
        if (j !== col) {
          row.push(Number(matrix[i][j]));
        }
      }
      subMatrix.push(row);
    }
    subMatrices.push(subMatrix);
    // rekursif hitung determinan submatriks
    const _subresult = laplaceExpansion(subMatrix);
    subresults.push(_subresult);
  }
  // hitung determinan dengan menjumlahkan hasil perkalian faktor dan determinan submatriks
  let determinant = 0;
  let determinantCalculation = "";
  for (let i = 0; i < multiplicativeFactors.length; i++) {
    determinant += multiplicativeFactors[i] * subresults[i].determinant;
    if (i == 0) {
      determinantCalculation += `(${multiplicativeFactors[i]} × (${subresults[i].determinant}))`;
    } else {
      if (multiplicativeFactors[i] >= 0) {
        determinantCalculation += ` + (${multiplicativeFactors[i]} × (${subresults[i].determinant}))`;
      } else {
        determinantCalculation += ` - (${Math.abs(multiplicativeFactors[i])} × (${subresults[i].determinant}))`;
      }
    }
  }
  return {
    mainMatrix: matrix,
    multiplicativeFactors: multiplicativeFactors,
    subMatrices: subMatrices,
    subresults: subresults,
    determinant,
    determinantCalculation,
    error: null,
  };
};
