import { Matrix } from "@/types/matrix";

export const generateRandomMatrix = (
  numRows: number,
  numCols: number,
  min: number = -10,
  max: number = 10,
): Matrix => {
  return Array.from({ length: numRows }, () =>
    Array.from({ length: numCols }, () =>
      Math.floor(Math.random() * (max - min + 1)) + min,
    ),
  );
};
