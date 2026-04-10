import React from "react";
import { styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import { Search } from "lucide-react";

interface Props {
  placeholder?: string;
  size?: "large" | "medium" | "small";
  variant?: "filled" | "outlined" | "mixed";
  fullWidth?: boolean;
  width?: string | number;

  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

const sizeMap = {
  large: {height: 56, padding: "4px 8px", iconSize: 24 },
  medium: {height: 40, padding: "4px 8px", iconSize: 20 },
  small: {height: 32, padding: "0 12px", iconSize: 20 },
};

const StyledSearchBox = styled("div", {
  shouldForwardProp: (prop) => prop !== "$size" && prop !== "$variant",
})<{
  $size: "large" | "medium" | "small";
  $variant: "filled" | "outlined" | "mixed";
}>(({ $size, $variant }) => {
  const s = sizeMap[$size];

//   const background =
//     $variant === "filled"
//       ? "var(--color-fill-primary)"
//       : $variant === "mixed"
//       ? "var(--color-fill-primary)"
//       : "transparent";

  const fontSize =   
    $size === "small"
      ? "12px"
      : $size === "medium"
      ? "14px"
      : "16px";

  return {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    height: s.height,
    padding: s.padding,
    borderRadius: 999,
    backgroundColor: "var(--color-fill-primary)",
    border: "1px solid var(--color-stroke-gray-quaternary)",
    fontFamily: "inherit",
    fontSize: fontSize,
    "&:hover": {
      border:
        $variant === "filled"
          ? "1px solid var(--color-stroke-brand-primary)" // border
          : "1px solid var(--color-stroke-brand-primary)", //outlined + mixed
    },
    "&:active": {
      border:
        $variant === "filled"
          ? "1px solid var(--color-stroke-brand-primary)" // border
          : "1px solid var(--color-stroke-brand-primary)", //outlined + mixed
    },
  };
});

const StyledInput = styled(InputBase, {
  shouldForwardProp: (prop) => prop !== "$size",
})<{
  $size: "large" | "medium" | "small";
}>(({ $size }) => {
  const s = sizeMap[$size];
  return {
    fontFamily: "inherit",
    fontSize: $size === "large" ? 16 : $size === "medium" ? 15 : 14,
    width: "100%",
    "& input": {
      padding: 0,
      lineHeight: `${s.height}px`,
    },
  };
});

export const CustomSearchInput: React.FC<Props> = ({
  placeholder = "Search",
  size = "medium",
  variant = "filled",
  fullWidth = true,
  width,

  value,
  defaultValue,
  onChange,
}) => {
  const s = sizeMap[size];

  return (
    <StyledSearchBox 
        $size={size} 
        $variant={variant} 
        style={{
            width: width ? width : fullWidth ? "100%" : "auto",
        }}
    >
      <Search style={{opacity: 0.5 }} className={`${s.iconSize ? `w-[${s.iconSize}px] h-[${s.iconSize}px]` : "w-5 h-5"}`} />
      <StyledInput
        $size={size}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </StyledSearchBox>
  );
};
