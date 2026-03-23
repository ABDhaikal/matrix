"use client";

import { FC, ReactNode, useState } from "react";

interface SubCramerAccordionProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  depth?: number;
}

const SubCramerAccordion: FC<SubCramerAccordionProps> = ({
  title,
  subtitle,
  children,
  depth = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const bgClass = depth % 2 === 0 ? "bg-[#dfa100]/20" : "bg-white/20";

  return (
    <div className="border-2 border-[#413014] rounded-xl w-full overflow-hidden">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-3 w-full p-3 bg-[#dfa100]/40 hover:bg-[#dfa100]/60 cursor-pointer text-left"
      >
        <span className="text-xs font-bold">{isOpen ? "▼" : "►"}</span>
        <span className="font-semibold text-sm">{title}</span>
        {subtitle && <span className="ml-auto text-sm font-mono">{subtitle}</span>}
      </button>

      {isOpen && <div className={`p-4 space-y-3 ${bgClass}`}>{children}</div>}
    </div>
  );
};

export default SubCramerAccordion;
