

interface carmersRulesInput {
    coefficients: number[][];
    constants: number[];
}

interface carmerRulesResult {
    numerators: number[][][];
    numeratorDeterminants: number[];
    denuminator: number[][];
    denumeratorDeterminant: number;
    solutions: number[];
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
             row.map((value, colIndex) => colIndex === i ? constants[rowIndex] : value));
        numerators.push(_numerator);
        numeratorDeterminants.push(basicDeterminant(_numerator).result);
    }
    const solutions = numeratorDeterminants.map(det => det / denumeratorDeterminant);
    return {
        numerators,
        numeratorDeterminants,
        denuminator,
        denumeratorDeterminant,
        solutions
    };
};