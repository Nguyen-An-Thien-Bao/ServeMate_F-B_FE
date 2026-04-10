import type { Dispatch, SetStateAction } from "react";
import { chipStyles } from "../table/row-items/chip/chip-config";

export const triggerStyle = {
    height: 32,
    maxHeight: "100%",
    px: 1.5,
    display: "inline-flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "8px",
    borderRadius: "8px",
    border: "1px solid var(--color-stroke-gray-quaternary)",
    backgroundColor: "var(--color-fill-primary)",
    cursor: "pointer",
    padding: "8px 12px",
    fontSize: "12px",
    lineHeight: "16px",
    letterSpacing: "0.5%",
    fontWeight: 400,
    "&:hover": {
        borderColor: "var(--color-stroke-brand-primary)",
    },
};

export const dropdownBoxStyles = {
    display: "flex",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: 12,
    textTransform: "capitalize",
    "&:hover": {
        backgroundColor: "#F2F4F7",
    },
}

export const overriderChipStyles : any = {
    ...chipStyles,
    hot: {
        ...chipStyles.hot,
        textColor: "text-accent-red"
    },
    cool: {
        ...chipStyles.cool,
        textColor: "text-accent-blue"
    },
    normal: {
        ...chipStyles.normal,
        textColor: "text-gray-400"
    },
    yes: {
        ...chipStyles.hot,
        textColor: "text-accent-green"
    },
    no: {
        ...chipStyles.cool,
        textColor: "text-gray-2"
    }
}

export type DropdownOption<T = string | number> = {
  value: T;
  label: string
}

export type DropdownProps<T> = {
  width?: number;
  options: DropdownOption[];
  placeholder: string;
  value?: T | undefined;
  setValue?: Dispatch<SetStateAction<T | undefined>>
};