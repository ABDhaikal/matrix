import { FC } from "react";
import BasicButon from "./BasicButon";
import { RefreshCcw } from "lucide-react";
import { Matrix } from "@/types/matrix";
import { generateRandomMatrix } from "@/utils/randomingMatrix";
import { cn } from "@/lib/utils";

interface RandomButtonProps {
  children?: React.ReactNode;
  sizeCol: number;
  sizeRow: number;
  onMatrixGenerated?: (matrix: number[][]) => void;
  sizeColOutput?: number;
  sizeRowOutput?: number;
  onOutputMatrixGenerated?: (matrix: number[][]) => void;
  className?: string;
}

const RandomButton: FC<RandomButtonProps> = ({
  children,
  sizeCol,
  sizeRow,
  onMatrixGenerated,
  sizeColOutput,
  sizeRowOutput,
  onOutputMatrixGenerated,
  className,
}) => {
  const handleClick = () => {
    if (onMatrixGenerated) {
      const randomMatrix = generateRandomMatrix(sizeRow, sizeCol);
      onMatrixGenerated(randomMatrix);
    }
    if (onOutputMatrixGenerated && sizeColOutput && sizeRowOutput) {
      const randomOutputMatrix = generateRandomMatrix(
        sizeRowOutput,
        sizeColOutput,
      );
      onOutputMatrixGenerated(randomOutputMatrix);
    }
  };
  return (
    <BasicButon
      onclick={handleClick}
      className={cn("w-24 flex items-center justify-center", className)}
    >
      {children || <RefreshCcw size={16} />}
    </BasicButon>
  );
};

export default RandomButton;
