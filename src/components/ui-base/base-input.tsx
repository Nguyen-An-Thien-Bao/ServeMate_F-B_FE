import React from "react";
import { styled } from "@mui/material/styles";

export interface CustomTextFieldProps {
  label?: string;
  placeholder?: string;

  className?: string;
  type?: string;

  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;

  size?: "large" | "medium" | "small";
  variant?: "filled" | "outlined" | "mixed";

  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  clearable?: boolean;

  supportingText?: string;
  error?: boolean;

  width?: number | string;
  fullWidth?: boolean;
  disabled?: boolean;
}

const sizeMap = {
  large: { h: 56, font: 14, radius: 16, padding: "8px 16px", gap: 12 },
  medium: { h: 40, font: 14, radius: 12, padding: "5px 12px", gap: 10 },
  small: { h: 36, font: 12, radius: 8, padding: "0 12px", gap: 8 },
};

const Wrapper = styled("div", {
  shouldForwardProp: (prop) => prop !== "$disabled",
})<{ $disabled?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: inherit;
  position: relative;
  // opacity: ${(p) => (p.$disabled ? 0.6 : 1)};
  cursor: ${(p) => (p.$disabled ? "not-allowed" : "default")};
`;

const StyledField = styled("div", {
  shouldForwardProp: (prop) =>
    prop !== "$size" && prop !== "$variant" && prop !== "$error" && prop !== "$hasValue" && prop !== "$disabled",
})<{
  $size: keyof typeof sizeMap;
  $variant: string;
  $error: boolean;
  $hasValue: boolean;
  $disabled?: boolean;
}>(({ $size, $variant, $error, $disabled }) => {
  const s = sizeMap[$size];

  return {
    display: "flex",
    alignItems: "center",
    gap: s.gap,
    height: s.h,
    padding: s.padding,
    borderRadius: s.radius,
    fontSize: s.font,
    backgroundColor:
      $disabled
        ? "var(--color-gray-4)"
        : $variant === "filled"
        ? "var(--color-fill-primary)"
        : $variant === "mixed"
        ? "var(--color-fill-primary)"
        : "var(--color-fill-primary)",

    border: $error
      ? "2px solid var(--color-accent-red)"
      : $variant === "outlined" || $variant === "mixed"
      ? "1px solid var(--color-stroke-gray-quaternary)"
      : "1px solid transparent",

    opacity: $disabled ? 0.6 : 1,
    cursor: $disabled ? "not-allowed" : "text",

    transition: "0.2s",

    "&:hover": !$disabled && {
      border: $error
        ? "2px solid var(--color-accent-red)"
        : $variant === "filled"
        ? "1px solid var(--color-stroke-brand-primary)"
        : $variant === "outlined"
        ? "1px solid var(--color-stroke-brand-primary)"
        : $variant === "mixed"
        ? "1px solid var(--color-stroke-brand-primary)"
        : "",
    },

    "&:focus-within": !$disabled && {
      border: `1px solid ${$error ? "var(--color-accent-red)" : "var(--color-stroke-brand-primary)"}`,
    },
  };
});

const StyledInput = styled("input", {
  shouldForwardProp: (prop) => prop !== "$size",
})<{
  $size: keyof typeof sizeMap;
}>(({ $size }) => {
  const s = sizeMap[$size];

  return {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: s.font,
    fontFamily: "inherit",

    "&:disabled": {
      color: "#7A7A7A",
      cursor: "not-allowed",
    },

    "&::placeholder": {
      color: "var(--color-text-black-medium)",
    },
  };
});

const SupportingText = styled("div", {
  shouldForwardProp: (prop) => prop !== "$error" && prop !== "$disabled",
})<{
  $error: boolean;
  $disabled?: boolean;
}>(({ $error, $disabled }) => ({
  position: "absolute",
  top: "100%",
  left: 0,
  fontSize: 14,
  color: $disabled ? "#8E8E8E" : $error ? "#D64545" : "#6F6F6F",
  marginLeft: 4,
  marginTop: 2,
}));

export const BaseTextField: React.FC<CustomTextFieldProps> = ({
  
  placeholder = "Placeholder",

  className = "",
  type = "text",


  value,
  defaultValue = "",
  onChange,
  onKeyPress,

  size = "medium",
  variant = "filled",


  startIcon,
  endIcon,
  clearable,

  supportingText,
  error = false,

  width,
  fullWidth = true,
  disabled
}) => {
  const showClear = clearable && value && !disabled;
  
  // Determine if component should be controlled or uncontrolled
  const isControlled = value !== undefined;
  
  // Only pass value OR defaultValue, not both
  const inputProps = isControlled
    ? { value: value ?? "" }
    : { defaultValue: defaultValue ?? "" };

  return (
    <Wrapper style={{ width: width ?? (fullWidth ? "100%" : "auto") }} $disabled={disabled}>
      <StyledField
        className={className}
        $size={size}
        $variant={variant}
        $error={error}
        $hasValue={!!value}
        $disabled={disabled}
      >
        {startIcon}

        <StyledInput
          $size={size}
          placeholder={placeholder}
          {...inputProps}
          type={type}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyPress={onKeyPress}
          disabled={disabled}
          className="w-full"
        />

        {showClear && (
          <span
            style={{ cursor: "pointer", opacity: 0.6 }}
            onClick={() => onChange?.("")}
          >
            ✕
          </span>
        )}

        {!showClear && endIcon}
      </StyledField>

      {supportingText && error && (
        <SupportingText $error={error} $disabled={disabled}>{supportingText}</SupportingText>
      )}
    </Wrapper>
  );
};