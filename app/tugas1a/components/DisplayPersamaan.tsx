import { FC } from "react";

interface DisplayPersamaanProps {
  coefficients: number[][];
  constants: number[];
}

const validateDisplay = (input: number) => {
  if (Number.isNaN(input)) {
    return "0";
  }
  if (input === -1 || input === 1) {
    return "";
  }
  return input.toPrecision(4).replace(/\.?0+$/, ""); // menghilangkan trailing zeros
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
                    {(() => {
                      // ngecek nilai seluruh koef sebelumnya kosong tidak
                      const isFirstNonZero = self
                        .slice(0, j)
                        .every((c) => c === 0);
                      let displayString;

                      if (coeff < 0) {
                        // jika koef negatif, tampilkan tanda minus
                        displayString = isFirstNonZero
                          ? `-${validateDisplay(-coeff)}`
                          : ` - ${validateDisplay(-coeff)}`;
                      } else {
                        // jika koef positif, tampilkan tanpa tanda plus (if first) atau dengan tanda plus (if not first)
                        displayString = isFirstNonZero
                          ? validateDisplay(coeff)
                          : ` + ${validateDisplay(coeff)}`;
                      }
                      return displayString;
                    })()}
                    <span className="font-bold p-1">{String.fromCharCode(120 + j)}</span>
                  </span>
                ),
            )}
            <span className="font-mono">= {constants[i].toPrecision(4)}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DisplayPersamaan;
