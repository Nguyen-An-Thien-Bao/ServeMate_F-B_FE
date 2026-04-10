import React from "react";
import { PaginationButton } from "./paginationButton";
import { PaginationNumberItem } from "./paginationNumberItem";

export interface PaginationProps {
  count: number;
  page: number;
  pageSize: number;
  onChange: (p: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  count,
  page,
  pageSize,
  onChange
}) => {
  const totalPages = Math.ceil(count / pageSize);

  const goPrev = () => {
    if (page > 1) onChange(page - 1);
  };

  const goNext = () => {
    if (page < totalPages) onChange(page + 1);
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={`flex gap-x-2 items-center select-none`}>
      
      <PaginationButton
        type="noLabel"
        direction="prev"
        disabled={page === 1}
        onClick={goPrev}
      />

      <div className={`flex gap-x-2 items-center`}>
        {pages.map((num) => (
          <PaginationNumberItem
            key={num}
            number={num}
            active={num === page}
            onClick={() => onChange(num)}
          />
        ))}
      </div>

      <PaginationButton
        type="noLabel"
        direction="next"
        disabled={page === totalPages}
        onClick={goNext}
      />
    </div>
  );
};

export default Pagination;