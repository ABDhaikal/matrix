export type Matrix = Array<Array<number | string>>;

export type MatrixResult = {
  result: Matrix;
  process: Matrix;
  error: string | null;
};
