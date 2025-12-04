import React from "react";
import {
  Box,
  Typography,
  Button as MuiButton,
  CircularProgress,
} from "@mui/material";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionLoading?: boolean;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = "Nada por aqui",
  description = "Ainda não há registros.",
  actionLabel,
  onAction,
  actionLoading = false,
  icon,
}) => {
  const defaultIcon = (
    <svg
      width="72"
      height="72"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M8 8h8M8 12h8M8 16h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 4,
        borderRadius: 2,
        backgroundColor: "background.paper",
        boxShadow: 1,
      }}
    >
      <Box sx={{ color: "text.secondary", mb: 2 }}>{icon || defaultIcon}</Box>
      <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", mb: 2, textAlign: "center" }}
      >
        {description}
      </Typography>
      {actionLabel && onAction && (
        <MuiButton
          variant="contained"
          onClick={onAction}
          disabled={!!actionLoading}
        >
          {actionLoading ? (
            <CircularProgress size={18} color="inherit" />
          ) : (
            actionLabel
          )}
        </MuiButton>
      )}
    </Box>
  );
};

export default EmptyState;
