import React from "react";

export interface PaginationNumberItemProps {
  number: number;
  active?: boolean;
  disable?: boolean;
  onClick?: () => void;
}

const PaginationNumberItem: React.FC<PaginationNumberItemProps> = ({
  number,
  active,
  disable,
  onClick
}) => {
  return (
    <div
      onClick={active ? undefined : onClick}
      className={`
        p-2 w-8 h-8 rounded-full
        flex justify-center items-center text-xs cursor-pointer transition
        hover:bg-fill-secondary active:bg-main-1 active:text-text-white-high
        ${active ? "bg-main-1 text-text-white-high" : "text-text-black-high/60"}
        ${disable && "bg-stroke-gray-quaternary text-text-black-low"}
      `}
    >
      {number}
    </div>
  );
};

export { PaginationNumberItem };