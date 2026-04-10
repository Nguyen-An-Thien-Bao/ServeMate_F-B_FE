import * as React from "react";
import { styled } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import Select, {type SelectChangeEvent } from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import { OutlinedInput } from "@mui/material";

export interface DropdownOption {
    value: string | number;
    label: string;
}

type DropdownSize = "small" | "medium" | "large";

export interface CustomDropdownProps {
    value?: string | number;
    defaultValue?: string | number;
    onChange?: (event: SelectChangeEvent<any>) => void;
    disabled?: boolean;
    options: DropdownOption[];
    placeholder?: string;
    size?: DropdownSize;
    fullWidth?: boolean;
    width?: string | number;
    className?: string;
}

const SIZE_CONFIG = {
    small: {
        height: 32,
        fontSize: "12px",
        padding: "6px 12px",
        menuItemFontSize: "12px",
    },
    medium: {
        height: 40,
        fontSize: "14px",
        padding: "10px 16px",
        menuItemFontSize: "14px",
    },
    large: {
        height: 56,
        fontSize: "16px",
        padding: "16px 20px",
        menuItemFontSize: "16px",
    },
} as const;

const CustomSelect = styled(Select, {
    shouldForwardProp: (prop) => prop !== "size",
})<{ size: DropdownSize }>(({ size }) => {
    const config = SIZE_CONFIG[size];
    return {
        borderRadius: 8,
        backgroundColor: "rgba(29,31,30,0.08)",
        fontFamily: "inherit",
        fontSize: config.fontSize,
        height: config.height,
        minHeight: config.height,

        "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--color-stroke-brand-primary)",
        },

        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--color-stroke-brand-primary)",
        },

        ".MuiSelect-select": {
            padding: config.padding,
            height: "100%",
            display: "flex",
            alignItems: "center",
        },

        ".Mui-disabled": {
            backgroundColor: "var(--color-gray-4)",
            color: "rgba(0, 0, 0, 0.3)",
            fontSize: config.fontSize,
            fontWeight: "400",
            lineHeight: "24px",
            borderRadius: "8px",
        },
    };
});

const CustomMenuItem = styled(MenuItem, {
    shouldForwardProp: (prop) => prop !== "size",
})<{ size: DropdownSize }>(({ size }) => {
    const config = SIZE_CONFIG[size];
    return {
        fontFamily: "inherit",
        fontSize: config.menuItemFontSize,
        fontWeight: "inherit",
        color: "inherit"
    };
});


export const CustomDropdown: React.FC<CustomDropdownProps> = ({
    value,
    defaultValue = "",
    onChange,
    disabled,
    options,
    placeholder = "Placeholder",
    size = "medium",
    fullWidth = true,
    width,
    className = ""
}) => {
    // MUI Select only supports "small" | "medium", so we use "medium" for "large" and handle styling separately
    const muiSize = size === "large" ? "medium" : size;
    
    return (
        <FormControl 
            fullWidth={fullWidth} 
            sx={{
                width: width ?? "100%",
            }}
            >
            <CustomSelect
                size={muiSize}
                value={value}
                onChange={onChange}
                disabled={disabled}
                defaultValue={defaultValue}
                displayEmpty
                input={<OutlinedInput />}
                className={className}
                renderValue={(selected: any) => {
                if (selected === "" || selected === null) {
                    return <span style={{ color: "#000000" }}>{placeholder}</span>;
                }
                return options.find((o) => o.value === selected)?.label ?? placeholder;
                }}
            >
                {/* <CustomMenuItem value="" size={size} disabled>
                {placeholder}
                </CustomMenuItem> */}

                {options.map((opt) => (
                <CustomMenuItem key={opt.value} value={opt.value} size={size}>
                    {opt.label}
                </CustomMenuItem>
                ))}
            </CustomSelect>
        </FormControl>
    );
};
