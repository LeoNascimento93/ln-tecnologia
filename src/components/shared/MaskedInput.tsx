import React, { useEffect, useState, useRef } from "react";
import { TextField } from "@mui/material";
import { formatCEP, formatPhone, onlyDigits } from "../../utils/mask";

type MaskType = "cep" | "phone" | "none";

interface MaskedInputProps {
  label: string;
  value?: string; // raw value (digits)
  onChange?: (raw: string) => void; // receives only digits
  mask?: MaskType;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  sx?: any;
  InputProps?: any;
}

export const MaskedInput: React.FC<MaskedInputProps> = ({
  label,
  value = "",
  onChange,
  mask = "none",
  placeholder,
  error,
  disabled,
  fullWidth,
  sx,
  InputProps,
}) => {
  const [display, setDisplay] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const formatted =
      mask === "cep"
        ? formatCEP(value)
        : mask === "phone"
        ? formatPhone(value)
        : value;
    setDisplay(formatted);
  }, [value, mask]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = onlyDigits(e.target.value);
    const formatted =
      mask === "cep"
        ? formatCEP(raw)
        : mask === "phone"
        ? formatPhone(raw)
        : e.target.value;
    setDisplay(formatted);
    onChange?.(raw);
    // set caret to end (simple approach)
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (el) el.selectionStart = el.selectionEnd = el.value.length;
    });
  };

  return (
    <TextField
      inputRef={inputRef}
      label={label}
      value={display}
      onChange={handleChange}
      placeholder={placeholder}
      error={!!error}
      helperText={error}
      disabled={disabled}
      fullWidth={fullWidth}
      sx={sx}
      InputProps={InputProps}
    />
  );
};

export default MaskedInput;
