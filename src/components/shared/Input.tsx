import React from "react";
import { TextField as MuiTextField } from "@mui/material";

interface CustomInputProps {
  label: string;
  error?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  fullWidth?: boolean;
  sx?: any;
  [key: string]: any;
}

export const Input: React.FC<CustomInputProps> = ({
  label,
  error,
  ...props
}) => {
  return (
    <MuiTextField
      {...props}
      label={label}
      error={!!error}
      helperText={error}
      fullWidth
      sx={{
        "& .MuiOutlinedInput-root": {
          color: "var(--text-primary)",
          "& fieldset": {
            borderColor: "var(--border-color)",
          },
          "&:hover fieldset": {
            borderColor: "var(--border-color)",
          },
          "&.Mui-focused fieldset": {
            borderColor: "var(--primary, #1976d2)",
          },
        },
        "& .MuiInputBase-input::placeholder": {
          opacity: 0.7,
        },
        ...props.sx,
      }}
    />
  );
};
