
export interface basicDeterminantOutput {
    result: number;
    error : boolean;
}

export const basicDeterminant = (matrix: number[][]): basicDeterminantOutput => {
    if (matrix.length !== matrix[0].length) {
        return { result: 0, error: true };
    }
    const n = matrix.length;
    if (n === 1) {
        return { result: matrix[0][0], error: false };
    }
    if (n === 2) {
        return { result: matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0], error: false };
    }
    let det = 0;
    for (let j = 0; j < n; j++) {
        const subMatrix = matrix.slice(1).map(row => row.filter((_, colIndex) => colIndex !== j));
        const subDeterminant = basicDeterminant(subMatrix);
        if (subDeterminant.error) {
            return { result: 0, error: true };
        }
        det += ((-1) ** j) * matrix[0][j] * subDeterminant.result;
    }
    return { result: det, error: false };
};