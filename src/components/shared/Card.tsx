import React from "react";
import { Card as MuiCard } from "@mui/material";
import type { CardProps as MuiCardProps } from "@mui/material";

interface CustomCardProps extends MuiCardProps {
  children: React.ReactNode;
}

export const Card: React.FC<CustomCardProps> = ({ children, ...props }) => {
  return (
    <MuiCard
      {...props}
      sx={{
        backgroundColor: "var(--bg-secondary, var(--bg-primary))",
        color: "var(--text-primary)",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        ...props.sx,
      }}
    >
      {children}
    </MuiCard>
  );
};
