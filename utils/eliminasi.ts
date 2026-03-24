export interface InputEliminasi {
  coefficients: number[][];
  constants: number[];
}

export interface ProcessStep {
  description: string;
  coeffBefore: number[][];
  constantsBefore: number[];
  coeff: number[][];
  constants: number[];
  processed: string[];
}

export interface EliminasiResult {
  steps: ProcessStep[];
  solutions: number[];
  error: boolean;
}

const hardCopyMatrix = (matrix: number[][]): number[][] => {
  return matrix.map((row) => [...row]);
};

const hardCopyArray = (array: number[]): number[] => {
  return [...array];
};

export const eliminasi = ({
  coefficients,
  constants,
}: InputEliminasi): EliminasiResult => {
  const n = coefficients.length;
  const steps: ProcessStep[] = [];
  const coff = hardCopyMatrix(coefficients);
  const cons = hardCopyArray(constants);

  // urutkan baris agar diagonal utama tidak nol
  for (let i = 0; i < n; i++) {
    if (coefficients[i][i] === 0) {
      let swapRow = -1;
      for (let j = i + 1; j < n; j++) {
        if (coefficients[j][i] !== 0) {
          swapRow = j;
          break;
        }
      }
      if (swapRow === -1) {
        return { steps, solutions: [], error: true };
      }
      [coefficients[i], coefficients[swapRow]] = [
        coefficients[swapRow],
        coefficients[i],
      ];
      [constants[i], constants[swapRow]] = [constants[swapRow], constants[i]];
    }
  }

  // eliminasi
  for (let i = 0; i < n - 1; i++) {
    const _description = `Eliminasi untuk variabel ${String.fromCharCode(i + 120)}`;
    const _coeffBefore = hardCopyMatrix(coefficients);
    const _constantsBefore = hardCopyArray(constants);

    const _coeff: number[][] = hardCopyMatrix(coefficients);
    const _constants: number[] = hardCopyArray(constants);

    const _processed = [];
    for (let j = i + 1; j < n; j++) {
      const factor = _coeff[j][i] / _coeff[i][i];
      const processedRow = `persamaan ${j + 1} =  persamaan ${j + 1} - (${factor.toFixed(2)}) * persamaan ${i + 1}`;
      _processed.push(processedRow);
      for (let k = i; k < n; k++) {
        _coeff[j][k] -= factor * _coeff[i][k];
      }
      _constants[j] -= factor * _constants[i];
    }
    steps.push({
      description: _description,
      coeffBefore: _coeffBefore,
      constantsBefore: _constantsBefore,
      coeff: _coeff,
      processed: _processed,
      constants: _constants,
    });
    coefficients = _coeff.map((row) => [...row]);
    constants = _constants;
  }

  // eliminasi balik
  const solutions = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    if (i !== n - 1) {
      let _description = `mencari nilai variabel ${String.fromCharCode(i + 120)}`;
      const _coeffBefore = coefficients.map((row) => [...row]);
      const _constantsBefore = [...constants];
      const _coeff = coefficients.map((row) => [...row]);
      const _constants = [...constants];
      const _processed = [];

      for (let j = i + 1; j < n; j++) {
        const factor = _coeff[i][j] / _coeff[j][j];
        const processedRow = `persamaan ${i + 1} = persamaan ${i + 1} - (${factor.toFixed(2)}) * persamaan ${j + 1}`;
        _processed.push(processedRow);
        for (let k = j; k < n; k++) {
          _coeff[i][k] -= factor * _coeff[j][k];
        }
        _constants[i] -= factor * _constants[j];
      }
      steps.push({
        description: _description,
        coeffBefore: _coeffBefore,
        constantsBefore: _constantsBefore,
        coeff: _coeff,
        processed: _processed,
        constants: _constants,
      });

      coefficients = _coeff.map((row) => [...row]);
      constants = _constants;
    }

    // normalisasi agar nilai variabel yang dicari jadi 1

    const _description = `normalisasi variabel ${String.fromCharCode(i + 120)}`;
    const _coeffBefore = coefficients.map((row) => [...row]);
    const _constantsBefore = [...constants];
    const _coeff = coefficients.map((row) => [...row]);
    const _constants = [...constants];
    const _processed = [];

    _processed.push(
      `${String.fromCharCode(i + 120)} = ${_constants[i].toFixed(2)} / ${_coeff[i][i].toFixed(2)}`,
    );
    solutions[i] = _constants[i] / _coeff[i][i];
    _coeff[i] = _coeff[i].map((c) => c / _coeff[i][i]);
    _constants[i] = solutions[i];
    coefficients = _coeff.map((row) => [...row]);
    constants = _constants;
    steps.push({
      description: _description,
      coeffBefore: _coeffBefore,
      constantsBefore: _constantsBefore,
      coeff: _coeff,
      processed: _processed,
      constants: _constants,
    });

    // for (let j = i + 1; j < n; j++) {
    //   const processedRow = `persamaan ${j} = persamaan ${j} - (${solutions[j].toFixed(2)}) * persamaan ${i + 1}`;
    //   _processed.push(processedRow);
    // }
    // _processed.push(
    //   `${String.fromCharCode(i + 120)} = ${_constants[i].toFixed(2)} / ${_coeff[i][i].toFixed(2)}`,
    // );
    // solutions[i] = _constants[i] / _coeff[i][i];
    // coefficients = _coeff.map((row) => [...row]);
    // constants = _constants;
    // const coeffDisplay = new Array(n).fill(0);
    // coeffDisplay[i] = 1;
    // _coeff.push(...coeffDisplay);
    // constants.push(solutions[i]);
    // steps.push({
    //   description: _description,
    //   coeffBefore: _coeffBefore,
    //   constantsBefore: _constantsBefore,
    //   coeff: _coeff,
    //   processed: _processed,
    //   constants: _constants,
    // });
  }
  return { steps, solutions, error: false };
};
