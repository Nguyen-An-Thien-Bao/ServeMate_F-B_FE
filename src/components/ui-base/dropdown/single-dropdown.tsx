import { Box, Popover } from "@mui/material";
import { useState } from "react";
import { X } from 'lucide-react';
import { ChipTag, type ChipVariant } from "../table/row-items/chip/chip-tag";
import { triggerStyle, type DropdownProps, dropdownBoxStyles, overriderChipStyles } from "./dropdown-configs";

type DropdownValue = ChipVariant | string | number;

const SingleDropdown = <T extends DropdownValue>({width = 120, options, placeholder, value, setValue} : DropdownProps<T>) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  // const [value, setValue] = useState<ChipVariant | string | number | null>();

  const open = Boolean(anchorEl);

  return (
    <>
      <Box
        minWidth={width}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={triggerStyle}
      >
        <span className="capitalize">{placeholder}</span>

        {value && <span className="flex items-center justify-center h-4 capitalize">
            <ChipTag paddingSize="sm" label={value}/>
        </span>}

        <span className="w-4 aspect-square flex items-center justify-center">
            <img src="/icons/Chevron.svg" alt="" className={`${anchorEl ? "rotate-180" : "rotate-0"} w-2.5 aspect-square`}/>
        </span>

        {value && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setValue?.(undefined);
            }}
            className="hover:cursor-pointer hover:opacity-80 w-4 aspect-square"
          >
            <X className="w-4 aspect-square text-text-black-medium/60" />
          </button>
        )}
      </Box>

      {/* Dropdown */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        disableAutoFocus
        disableEnforceFocus
        slotProps={{
            paper: {
                sx: {
                    borderRadius: "16px",
                    padding: "8px",
                    width: 240,
                    bgcolor: "var(--color-bg-white)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                },
            },
            root: {
                'aria-hidden': open ? false : undefined,
            },
        }}
      >
        {options.map((item : any, idx) => (
          <Box
            key={idx}
            onClick={() => {
              setValue?.(item.value);
              setAnchorEl(null);
            }}
            sx={{
                ...dropdownBoxStyles,
                backgroundColor: item.value === value ? "var(--color-fill-tertiary)" : "",
            }}
          >
            <span className={`${overriderChipStyles[item?.value]?.textColor} typo-body-medium`}>{item.label}</span>
          </Box>
        ))}
      </Popover>
    </>
  );
}

export default SingleDropdown