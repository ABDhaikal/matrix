



interface subtitusiInput {
    coefficients: number[][];
    constants: number[];
}

interface subtitusiProcessStep {
    description: string;
    matrix: number[][];
    processedMatrix: string[][];
    constants: number[];
    constantsProcessed: string[];
}

interface subtitusiResult {
    steps: subtitusiProcessStep[];
    solutions: number[];
    error:boolean;
}

export const subtitusi = (input: subtitusiInput): subtitusiResult => {
    const { coefficients, constants } = input;
    const n = coefficients.length;
    const steps: subtitusiProcessStep[] = [];

    // cek ukuran matriks harus kotak
    if (coefficients.some(row => row.length !== n)) {
        return { steps, solutions: [], error: true };
    }

    // subtitusi tiap kolom
    for (let i = 0; i < n; i++) {
        const _description = `Substitusi untuk variabel ke-${i + 1}`;
        const _matrix = coefficients.map(row => [...row]);
        const _processedMatrix = _matrix.map((row, rowIndex) =>
            row.map((value, colIndex) => colIndex === i ? 'x' : value.toString()));
        const _constantsProcessed = constants.map((value, index) => index === i ? 'x' : value.toString());
        steps.push({ description: _description, matrix: _matrix, processedMatrix: _processedMatrix, constants: constants, constantsProcessed: _constantsProcessed });
    }
    return { steps, solutions: [], error: false };

}
