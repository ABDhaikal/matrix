"use client";

// https://www.youtube.com/watch?v=3jDCr_nhUO0

import { cn } from "@/lib/utils";
import { Matrix } from "@/types/matrix";
import { Upload } from "lucide-react";
import Papa from "papaparse";
import { FC } from "react";
import BasicButon from "./BasicButon";

interface UploadCSVMatrixButtonProps {
  children?: React.ReactNode;
  onMatrixInput: (matrix: number[][] ) => void;
  sizeCol: number;
  sizeRow: number;
  canChangeSize?: boolean;
  onChangeColSize?: (sizeCol: number) => void;
  onChangeRowSize?: (sizeRow: number) => void;
  className?: string;
  mustSquare?: boolean;
}

const UploadCSVMatrixButton: FC<UploadCSVMatrixButtonProps> = ({
  children,
  onMatrixInput,
  sizeCol,
  sizeRow,
  canChangeSize,
  onChangeColSize,
  onChangeRowSize,
  mustSquare,
  className,
}) => {
  const showError = (message: string) => {
    alert(message);
  };

  const validateAndSubmit = (matrix: number[][]) => {
    if (matrix.length === 0) {
      showError("CSV tidak boleh kosong.");
      return;
    }

    const parsedRowSize = matrix.length;
    const parsedColSize = matrix[0]?.length ?? 0;

    if (parsedColSize === 0) {
      showError("CSV tidak memiliki kolom yang valid.");
      return;
    }

    if (mustSquare && parsedRowSize !== parsedColSize) {
      showError(
        "Matriks harus persegi (jumlah baris harus sama dengan kolom).",
      );
      return;
    }

    if (canChangeSize) {
      onChangeRowSize?.(parsedRowSize);
      onChangeColSize?.(parsedColSize);
    } else if (parsedRowSize !== sizeRow || parsedColSize !== sizeCol) {
      showError(
        `Ukuran matriks tidak sesuai. Diharapkan ${sizeRow}x${sizeCol}, tetapi file berisi ${parsedRowSize}x${parsedColSize}.`,
      );
      return;
    }

    onMatrixInput(matrix as number[][]);
  };

  const handleFile = (file: File) => {
    Papa.parse<string[]>(file, {
      skipEmptyLines: "greedy",
      complete: (result) => {
        if (result.errors.length > 0) {
          showError(`Gagal membaca CSV: ${result.errors[0].message}`);
          return;
        }

        const rows = result.data;
        if (!rows || rows.length === 0) {
          showError("CSV tidak boleh kosong.");
          return;
        }

        const colCount = rows[0]?.length ?? 0;
        if (colCount === 0) {
          showError("CSV tidak memiliki data kolom.");
          return;
        }

        const matrix: number[][] = [];

        for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
          const row = rows[rowIndex];

          if (row.length !== colCount) {
            showError(
              `Jumlah kolom tidak konsisten pada baris ke-${rowIndex + 1}.`,
            );
            return;
          }

          // parsing dan validasi setiap nilai dalam baris
          const parsedRow: number[] = [];
          for (let colIndex = 0; colIndex < row.length; colIndex += 1) {
            const value = row[colIndex]?.trim() ?? "";
            const parsed = Number(value);

            if (value === "" || Number.isNaN(parsed)) {
              showError(
                `Nilai tidak valid pada baris ${rowIndex + 1}, kolom ${
                  colIndex + 1
                }: "${row[colIndex]}".`,
              );
              return;
            }

            parsedRow.push(parsed);
          }

          matrix.push(parsedRow);
        }

        validateAndSubmit(matrix);
      },
      error: (error) => {
        showError(`Terjadi kesalahan saat membaca file: ${error.message}`);
      },
    });
  };

  const handleClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv,text/csv";

    input.onchange = (event) => {
      const target = event.target as HTMLInputElement;
      const file = target.files?.[0];

      if (!file) {
        showError("File CSV belum dipilih.");
        return;
      }

      handleFile(file);
    };

    input.click();
  };

  return (
    <BasicButon
      onclick={handleClick}
      className={cn("w-24 flex items-center justify-center", className)}
    >
      {children || <Upload size={16} />}
    </BasicButon>
  );
};

export default UploadCSVMatrixButton;
