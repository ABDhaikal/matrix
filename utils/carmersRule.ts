import { basicDeterminant } from "@/utils/basicDeterminant";

export interface carmersRulesInput {
  coefficients: number[][];
  constants: number[];
}

export interface carmerRulesResult {
  numerators: number[][][];
  numeratorDeterminants: number[];
  denuminator: number[][];
  denumeratorDeterminant: number;
  solutions: number[];
  details?: string;
}

export const carmersRules = (input: carmersRulesInput): carmerRulesResult => {
  const { coefficients, constants } = input;
  const n = coefficients.length;
  const denuminator = coefficients;
  const denumeratorDeterminant = basicDeterminant(denuminator).result;
  const numerators: number[][][] = [];
  const numeratorDeterminants: number[] = [];
  for (let i = 0; i < n; i++) {
    const _numerator = coefficients.map((row, rowIndex) =>
      row.map((value, colIndex) =>
        colIndex === i ? constants[rowIndex] : value,
      ),
    );
    numerators.push(_numerator);
    numeratorDeterminants.push(basicDeterminant(_numerator).result);
  }
  const solutions =
    denumeratorDeterminant === 0
      ? numeratorDeterminants.map(() => Number.NaN)
      : numeratorDeterminants.map((det) => det / denumeratorDeterminant);

  //   identifikasi solusi unik, tak hingga, atau tidak ada solusi
  let details = "";
  if (denumeratorDeterminant === 0) {
    if (numeratorDeterminants.every((det) => det === 0)) {
      details = "Sistem memiliki tak hingga banyak solusi.";
    } else {
      details = "Sistem tidak memiliki solusi.";
    }
  } else {
    details = "Sistem memiliki solusi unik / cuma punya satu solusi.";
  }

  return {
    numerators,
    numeratorDeterminants,
    denuminator,
    denumeratorDeterminant,
    solutions,
    details,
  };
};
