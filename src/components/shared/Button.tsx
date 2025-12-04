import React from "react";
import { Button as MuiButton } from "@mui/material";
import type { ButtonProps as MuiButtonProps } from "@mui/material";

interface CustomButtonProps extends MuiButtonProps {
  children: React.ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<CustomButtonProps> = ({
  children,
  loading = false,
  fullWidth = false,
  disabled,
  ...props
}) => {
  return (
    <MuiButton
      {...props}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      sx={{
        textTransform: "none",
        fontSize: "1rem",
        fontWeight: 500,
        ...props.sx,
      }}
    >
      {loading ? "Carregando..." : children}
    </MuiButton>
  );
};
