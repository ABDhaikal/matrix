import { cn } from "@/lib/utils";
import { FC } from "react";

interface InputMatrixProps {
  className?: string;
  children?: React.ReactNode;
  isactive?: boolean;
  onclick?: () => void;
}

const BasicButon: FC<InputMatrixProps> = ({
  className,
  children,
  isactive = false,
  onclick,
}) => {
  return (
    <div
      onClick={onclick}
      className={cn(
        {
          "border-3 border-[#413014] rounded-md  p-1 w-24 text-center bg-[#dfa100]": true,
          "bg-[#dfa100] hover:bg-[#dfa100]/70 cursor-pointer": !isactive,
          "bg-[#dfa100]/50 ": isactive,
        },
        className,
      )}
    >
      {children || "BasicButon"}
    </div>
  );
};

export default BasicButon;
