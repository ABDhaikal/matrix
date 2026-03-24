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

export const eliminasi = ({
  coefficients,
  constants,
}: InputEliminasi): EliminasiResult => {
  const n = coefficients.length;
  const steps: ProcessStep[] = [];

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
  for (let i = 0; i < n; i++) {
    const _description = `Eliminasi untuk variabel ${String.fromCharCode(i + 120)}`;
    const _coeffBefore = coefficients.map((row) => [...row]);
    const _constantsBefore = [...constants];
    const _coeff = coefficients.map((row) => [...row]);
    const _constants = [...constants];
    const _processed = [];
    for (let j = i + 1; j < n; j++) {
      const factor = _coeff[j][i] / _coeff[i][i];
      const processedRow = `persamaan ke-${j + 1} - (${factor.toFixed(2)}) * persamaan ke-${i + 1}`;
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
    const _description = `Eliminasi balik untuk variabel ${String.fromCharCode(i + 120)}`;
    const _coeffBefore = coefficients.map((row) => [...row]);
    const _constantsBefore = [...constants];
    const _coeff = coefficients.map((row) => [...row]);
    const _constants = [...constants];
    const _processed = [];
    let sum = 0;
    for (let j = i + 1; j < n; j++) {
      sum += _coeff[i][j] * solutions[j];
      const processedRow = `persamaan ke-${i + 1} - (${_coeff[i][j].toFixed(2)}) * solusi variabel ${String.fromCharCode(j + 120)}`;
      _processed.push(processedRow);
    }
    _processed.push(
      `solusi variabel ${String.fromCharCode(i + 120)} = (konstanta ke-${i + 1} - ${sum.toFixed(2)}) / koefisien ${_coeff[i][i].toFixed(2)}`,
    );
    solutions[i] = (_constants[i] - sum) / _coeff[i][i];
    coefficients = _coeff.map((row) => [...row]);
    constants = _constants;
    const coeffDisplay = new Array(n).fill(0);
    coeffDisplay[i] = 1;
    _coeff.push(...coeffDisplay);
    constants.push(solutions[i]);
    steps.push({
      description: _description,
      coeffBefore: _coeffBefore,
      constantsBefore: _constantsBefore,
      coeff: _coeff,
      processed: _processed,
      constants: _constants,
    });
  }
  return { steps, solutions, error: false };
};
