import { FC } from "react";

interface SettingMatrixProps {
  displayedMatrix: any[][];
  onChange: (matrix: any[][]) => void;
  numCols: number;
  numRows: number;
  OnChangeCols: (numCols: number) => void;
  OnChangeRows: (numRows: number) => void;
}

const SettingMatrix: FC<SettingMatrixProps> = ({
  displayedMatrix,
  onChange,
  numCols,
  numRows,
  OnChangeCols,
  OnChangeRows,
}) => {
  return <div>SettingMatrix</div>;
};

export default SettingMatrix;
