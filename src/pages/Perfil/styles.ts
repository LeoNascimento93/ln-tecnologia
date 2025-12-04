import type { SxProps } from "@mui/system";

export const container: SxProps = {
  py: 4,
};

export const card: SxProps = {
  p: 3,
  borderRadius: 2,
};

export const header: SxProps = {
  display: "flex",
  alignItems: "center",
  gap: 3,
  mb: 4,
  pb: 3,
  borderBottom: "1px solid",
  borderColor: "divider",
};

export const avatar: SxProps = {
  width: 100,
  height: 100,
  fontSize: "3rem",
};

export const headerInfo: SxProps = {
  flex: 1,
};

export const section: SxProps = {
  mb: 4,
};

export const sectionTitle: SxProps = {
  mb: 2,
  fontWeight: 600,
  color: "primary.main",
};

export const formGrid: SxProps = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
  gap: 2,
  mb: 3,
};

export const formGridFull: SxProps = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: 2,
  mb: 3,
};

export const inputBox: SxProps = {
  display: "flex",
  flexDirection: "column",
  gap: 1,
};

export const label: SxProps = {
  fontSize: "0.875rem",
  fontWeight: 500,
  color: "text.primary",
};

export const inputField: SxProps = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 1,
  fontSize: "0.95rem",
  fontFamily: "inherit",
  transition: "all 0.2s",
  "&:focus": {
    outline: "none",
    borderColor: "primary.main",
    boxShadow: "0 0 0 2px rgba(25, 118, 210, 0.1)",
  },
  "&:disabled": {
    backgroundColor: "action.disabledBackground",
    color: "text.disabled",
    cursor: "not-allowed",
  },
};

export const passwordToggle: SxProps = {
  cursor: "pointer",
  color: "primary.main",
  userSelect: "none",
};

export const actionButtons: SxProps = {
  display: "flex",
  gap: 2,
  mt: 4,
  pt: 2,
  borderTop: "1px solid",
  borderColor: "divider",
};

export const button: SxProps = {
  flex: 1,
  padding: "12px 16px",
  fontSize: "0.95rem",
  fontWeight: 500,
  borderRadius: 1,
  border: "none",
  cursor: "pointer",
  transition: "all 0.2s",
};

export const buttonPrimary: SxProps = {
  ...button,
  backgroundColor: "primary.main",
  color: "primary.contrastText",
  "&:hover": {
    backgroundColor: "primary.dark",
  },
  "&:disabled": {
    backgroundColor: "action.disabledBackground",
    color: "text.disabled",
    cursor: "not-allowed",
  },
};

export const buttonSecondary: SxProps = {
  ...button,
  backgroundColor: "transparent",
  color: "primary.main",
  border: "1px solid",
  borderColor: "primary.main",
  "&:hover": {
    backgroundColor: "primary.light",
    borderColor: "primary.main",
  },
};

export const buttonDanger: SxProps = {
  ...button,
  backgroundColor: "error.main",
  color: "error.contrastText",
  "&:hover": {
    backgroundColor: "error.dark",
  },
};

export const tabButtons: SxProps = {
  display: "flex",
  gap: 1,
  mb: 3,
  borderBottom: "1px solid",
  borderColor: "divider",
};

export const tabButton: SxProps = {
  padding: "12px 20px",
  border: "none",
  backgroundColor: "transparent",
  color: "text.secondary",
  fontSize: "0.95rem",
  fontWeight: 500,
  cursor: "pointer",
  borderBottom: "2px solid transparent",
  transition: "all 0.2s",
  "&:hover": {
    color: "text.primary",
  },
};

export const tabButtonActive: SxProps = {
  ...tabButton,
  color: "primary.main",
  borderBottomColor: "primary.main",
};

export const alertBox: SxProps = {
  padding: "12px 16px",
  borderRadius: 1,
  marginBottom: 2,
  display: "flex",
  gap: 2,
  alignItems: "flex-start",
};

export const alertSuccess: SxProps = {
  ...alertBox,
  backgroundColor: "success.light",
  color: "success.main",
  border: "1px solid",
  borderColor: "success.main",
};

export const alertError: SxProps = {
  ...alertBox,
  backgroundColor: "error.light",
  color: "error.main",
  border: "1px solid",
  borderColor: "error.main",
};

export const loadingSpinner: SxProps = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1,
  fontSize: "0.9rem",
};
