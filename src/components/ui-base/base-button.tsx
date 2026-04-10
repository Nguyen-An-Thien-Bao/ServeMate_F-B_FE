import React from "react";
import { Button, styled } from "@mui/material";
import type { ButtonProps } from "@mui/material";

// 3 custom colors
const COLORS = {
    primary: "var(--color-main-1)",
    secondary: "var(--color-fill-vibrant-tertiary)",
    none: "none",
};

// 5 sizes
const SIZE_MAP = {
    xs: {
        padding: "3px 12px",
        borderRadius: 20,
        typo: "typo-body-medium-emphasized",
        height: 32
    },
    sm: {
        padding: "5px 16px",
        borderRadius: 20,
        typo: "typo-body-medium-emphasized",
        height: 40
    },
    md: {
        padding: "6px 24px",
        borderRadius: 20,
        typo: "typo-body-large-emphasized",
        height: 40
    },
    lg: {
        padding: "16px 48px",
        borderRadius: 28,
        typo: "typo-h3-emphasized",
        height: 56
    },
    xl: {
        padding: "14px 34px",
        borderRadius: 40,
        typo: "typo-h2-emphasized",
        height: 96
    },
    circle: {
        padding: "0",
        borderRadius: "50%",
        typo: "typo-body-medium-emphasized",
        height: 40
    }
};


interface BaseButtonProps extends ButtonProps {
bgcolor?: keyof typeof COLORS;
bsize?: keyof typeof SIZE_MAP;
startIcon?: React.ReactNode;
endIcon?: React.ReactNode;
}


const StyledButton = styled(Button)<BaseButtonProps>(({ bgcolor = "primary", bsize = "md" }) => {
    const s = SIZE_MAP[bsize];
    const isCircle = bsize === "circle"
    return {
        backgroundColor: COLORS[bgcolor],
        textTransform: "none",
        padding: s.padding,
        height: s.height,
        borderRadius: s.borderRadius,
        fontSize: "inherit",
        lineHeight: "inherit",
        fontWeight: bsize === "xs" || bsize === "sm" || bsize === "md" ? "500" : "600" ,

        color: "var(--color-text-black-high)",
        fontFamily: "var(--font-notosanjp)",

        ...(
            isCircle && {
                minWidth: 0,
                width: 40,
                height: 40,
                justifyContent: "center",
                padding: 0
            }
        ),

        display: "flex",
        alignItems: "center",
        // justifyContent: "center",
        gap: 8,
        ":hover": {
            backgroundColor: "var(--color-main-2)",
        },

        '& .MuiButton-startIcon': {
            marginRight: 0,
            marginLeft: -3,
        },
        '& .MuiButton-endIcon': {
            marginLeft: 0,
            marginRight: 0,
        },
        
        // Secondary button styling
        ...(bgcolor === "secondary" && {
            '& .MuiButton-startIcon, & .MuiButton-endIcon': {
                color: "var(--color-gray-4)",
                '& svg': {
                    color: "var(--color-gray-4)",
                },
            },
            ":hover": {
                backgroundColor: "var(--color-fill-vibrant-primary)",
            },
        }),
        
        '&.Mui-disabled': {
            backgroundColor: bgcolor === "secondary" ? "var(--color-gray-4)" : "var(--color-main-4)",
            color: "var(--color-text-black-low)",
            '& p': {
                color: "var(--color-text-black-low)",
            },
            '& .MuiButton-startIcon, & .MuiButton-endIcon': {
                color: "var(--color-text-black-low)",
                opacity: 1,
                '& svg': {
                    color: "var(--color-text-black-low)",
                },
                '& img': {
                    opacity: 0.3,
                },
            },
        },
    };
});


const BaseButton: React.FC<BaseButtonProps> = ({ startIcon, endIcon, children, ...props }) => {
// Apply tailwind typography classes via className
    const typoClass = SIZE_MAP[props.bsize || 'md'].typo;
    return (
        <StyledButton {...props} className={props.className || ""} startIcon={startIcon} endIcon={endIcon}>
            <p className={`${typoClass}`}>{children}</p>
        </StyledButton>
    );
};


export default BaseButton;