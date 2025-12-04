import React from "react";
import { CircularProgress, Box } from "@mui/material";

interface LoadingProps {
  message?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  message = "Carregando...",
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      <CircularProgress sx={{ mb: 2 }} />
      <p>{message}</p>
    </Box>
  );
};
