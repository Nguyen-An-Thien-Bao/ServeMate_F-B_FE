import type React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationButtonProps {
  type: "startIcon" | "endIcon" | "noLabel";
  direction: "prev" | "next";
  disabled?: boolean;
  onClick?: () => void;
}

const typeClasses: Record<string, string> = {
  startIcon: "py-1.5 pr-2 pl-1 w-13",
  endIcon: "py-1.5 pr-1 pl-2 w-13.25",
  noLabel: "p-1.5 w-8 aspect-square rounded-full!",
};

const PaginationButton: React.FC<PaginationButtonProps> = ({
  type,
  direction,
  disabled,
  onClick
}) => {
  const showIconLeft = direction === "prev";
  const showIconRight = direction === "next";

  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={`
        flex items-center justify-center h-8
        ${typeClasses[type]}
        ${
          disabled
            ? "bg-gray-4 rounded-sm border border-stroke-gray-quaternary outline outline-transparent text-text-black-low"
            : "bg-fill-primary rounded-sm border border-stroke-gray-quaternary outline outline-transparent text-text-black-medium hover:cursor-pointer hover:border-stroke-gray-primary hover:outline-stroke-gray-primary"
        }
      `}
    >
      {showIconLeft && <ChevronLeft className="w-4 h-4" />}
      {type !== "noLabel" && <span className="capitalize text-[10px] leading-3.5 tracking-[1.2%] font-normal">{direction}</span>}
      {showIconRight && <ChevronRight className="w-4 h-4" />}
    </div>
  );
};

export { PaginationButton };