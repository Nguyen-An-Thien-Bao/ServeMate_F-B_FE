import { Box, Popover } from "@mui/material";
import { useState } from "react";
import { X } from 'lucide-react';
import { type ChipVariant } from "../table/row-items/chip/chip-tag";
import { CustomSearchInput } from "../base-search-input";
import CheckBox from "../checkBox";
import { triggerStyle, dropdownBoxStyles } from "./dropdown-configs";

const SearchCheckBoxDropdown = ({width = 87, options, placeholder} : { width?: number | undefined; options: string[]; placeholder: string;}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [value, setValue] = useState<ChipVariant | string | number | null>();
  const [selected, setSelected] = useState<any[]>([]);


  const toggle = (value: any) => {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  return (
    <>
      {/* Trigger */}
      <Box
        minWidth={width}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={triggerStyle}
      >
        <span className="capitalize">{placeholder}</span>

        {selected.length > 0 && (
          <>
            <span className="w-5 text-accent-green font-semibold aspect-square rounded-md text-center typo-body-xs border border-stroke-gray-quaternary bg-fill-white flex justify-center items-center">{selected.length}</span>
            <span className="typo-body-small tracking-wide font-semibold leading-4">Selected</span>
          </>
        )}

        <span className="w-4 aspect-square flex items-center justify-center">
            <img src="/icons/Chevron.svg" alt="" className={`${anchorEl ? "rotate-180" : "rotate-0"} w-2.5 aspect-square`}/>
        </span>

        {selected.length > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelected([]);
            }}
            className="hover:cursor-pointer hover:opacity-80 w-4 aspect-square"
          >
            <X className="w-4 aspect-square text-text-black-medium/60" />
          </button>
        )}
      </Box>

      {/* Dropdown */}
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        slotProps={{
            paper: {
                sx: {
                    borderRadius: "16px",
                    padding: "8px",
                    width: 240,
                    maxHeight: 252,
                    bgcolor: "var(--color-bg-white)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                },
            },
        }}
      >
        <div className="h-8">
          <CustomSearchInput fullWidth size="small" placeholder="Search" onChange={setValue}/>
        </div>
        <div className="flex flex-col gap-y-1 max-h-56 overflow-y-auto">
          {options.filter((ele : string) => ele.includes(String(value ?? ""))).map((item, idx) => {
            const checked = selected.includes(item);

            return (
              <Box
                  key={idx}
                  onClick={() => toggle(item)}
                  sx={{
                      ...dropdownBoxStyles,
                      gap: '15px',
                      backgroundColor: checked ? "var(--color-main-5)" : "transparent",
                  }}
              >
                <CheckBox checked={checked} onChange={() => toggle(item)} />
                <span className={`typo-body-medium`}>{item}</span>
              </Box>
            );
          })}
        </div>
      </Popover>
    </>
  );
}

export default SearchCheckBoxDropdown