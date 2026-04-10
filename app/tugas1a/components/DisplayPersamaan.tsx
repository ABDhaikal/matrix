import { FC } from "react";

interface DisplayPersamaanProps {
  coefficients: number[][];
  constants: number[];
}

const validateDisplay = (input: number, selfRow: number[], index: number) => {
  // ngecek nilai kolom sebelumnya kosong tidak
  const isFirstValue = selfRow.slice(0, index).every((c) => c === 0);

  if (input === -1) {
    return `${input}` ;
  }
  if (input === 1) {
    return isFirstValue ? "" : "+";
  }
  if (input < 0) {
    return `${input}`;
  }
  return isFirstValue ? `${input.toFixed(2)}` : `+ ${input.toFixed(2)}`;
};

const DisplayPersamaan: FC<DisplayPersamaanProps> = ({
  coefficients,
  constants,
}) => {
  return (
    <div className="flex flex-col gap-2">
      {coefficients.map((row, i) => (
        <div key={i} className="flex flex-col gap-2">
          persamaan {i + 1}:{" "}
          <div className="pl-2">
            {row.map(
              (coeff, j, self) =>
                coeff !== 0 && (
                  <span key={j} className="font-mono">
                    {validateDisplay(coeff, self, j)}
                    <span className="font-bold p-1">
                      {String.fromCharCode(120 + j)}
                    </span>
                  </span>
                ),
            )}
            <span className="font-mono">= {constants[i].toFixed(3)}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DisplayPersamaan;
