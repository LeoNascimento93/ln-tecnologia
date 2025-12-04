import React from "react";
import { Box, type BoxProps } from "@mui/material";
import type { OS } from "../../types";

type StatusType = OS["status"];

interface StatusBadgeProps extends BoxProps {
  status: StatusType;
  variant?: "solid" | "outlined";
  size?: "small" | "medium" | "large";
}

const getStatusColorsBase = (
  status: StatusType
): { bg: string; text: string; border: string } => {
  switch (status) {
    case "Aguardando Análise":
      return { bg: "#FFF3E0", text: "#F57C00", border: "#FFB74D" };
    case "Orçamento Enviado":
      return { bg: "#E3F2FD", text: "#1976D2", border: "#64B5F6" };
    case "Orçamento Aprovado":
      return { bg: "#E8F5E9", text: "#388E3C", border: "#81C784" };
    case "Em Execução":
      return { bg: "#F3E5F5", text: "#7B1FA2", border: "#CE93D8" };
    case "Finalizada":
      return { bg: "#C8E6C9", text: "#2E7D32", border: "#81C784" };
    case "Cancelada":
      return { bg: "#FFCDD2", text: "#C62828", border: "#EF9A9A" };
    default:
      return { bg: "#F5F5F5", text: "#616161", border: "#BDBDBD" };
  }
};

const getSizeStyles = (
  size: "small" | "medium" | "large"
): { px: number; py: number; fontSize: string } => {
  switch (size) {
    case "small":
      return { px: 1, py: 0.3, fontSize: "0.7rem" };
    case "medium":
      return { px: 1.5, py: 0.5, fontSize: "0.875rem" };
    case "large":
      return { px: 2, py: 0.75, fontSize: "1rem" };
    default:
      return { px: 1.5, py: 0.5, fontSize: "0.875rem" };
  }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  variant = "solid",
  size = "medium",
  sx,
  ...props
}) => {
  const colors = getStatusColorsBase(status);
  const sizeStyles = getSizeStyles(size);

  const baseStyles = {
    display: "inline-block",
    borderRadius: 1,
    fontWeight: 700,
    whiteSpace: "nowrap",
    ...sizeStyles,
  };

  const solidStyles = {
    ...baseStyles,
    backgroundColor: colors.bg,
    color: colors.text,
    border: "none",
  };

  const outlinedStyles = {
    ...baseStyles,
    backgroundColor: "transparent",
    color: colors.text,
    border: `1.5px solid ${colors.border}`,
  };

  return (
    <Box
      sx={{
        ...(variant === "solid" ? solidStyles : outlinedStyles),
        ...(sx as any),
      }}
      {...props}
    >
      {status}
    </Box>
  );
};

export default StatusBadge;
