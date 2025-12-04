export const container = {
  width: "100%",
  padding: "2rem 0",
  minHeight: "80vh",
};

export const header = {
  marginBottom: "2rem",
  "& h1": {
    fontSize: "2rem",
    color: "text.primary",
    marginBottom: "0.5rem",
    margin: 0,
  },
};

export const tabs = {
  display: "flex",
  gap: "1rem",
  marginBottom: "2rem",
  borderBottom: "2px solid",
  borderColor: "divider",
};

export const tabButton = {
  background: "none",
  border: "none",
  padding: "1rem 1.5rem",
  fontSize: "1rem",
  cursor: "pointer",
  color: "text.secondary",
  borderBottom: "3px solid transparent",
  transition: "all 0.3s ease",
  "&:hover": {
    color: "text.primary",
  },
  "&.active": {
    color: "primary.main",
    borderBottomColor: "primary.main",
  },
};

export const osList = {
  display: "grid",
  gap: "1rem",
};

export const osItem = {
  cursor: "pointer",
  transition: "all 0.3s ease",
  padding: "1.5rem",
  backgroundColor: "background.paper",
  borderRadius: "8px",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: 3,
  },
};

export const osItemHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "1rem",
  gap: "1rem",
  "& h3": {
    margin: 0,
    color: "text.primary",
  },
};

export const osStatus = {
  padding: "0.4rem 0.8rem",
  borderRadius: "4px",
  color: "white",
  fontSize: "0.8rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

export const osProblema = {
  color: "text.secondary",
  marginBottom: "0.5rem",
};

export const title = {
  fontSize: "1.75rem",
  fontWeight: 700,
  marginBottom: 3,
  color: "text.primary",
};

export const orderCard = {
  cursor: "pointer",
  transition: "0.3s",
  "&:hover": {
    boxShadow: 3,
  },
};

export const modalCard = {
  marginTop: 3,
  padding: 3,
  backgroundColor: "background.paper",
};

export const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 999,
};

export const modalContent = {
  backgroundColor: "background.default",
  borderRadius: "8px",
  width: "90%",
  maxWidth: "600px",
  maxHeight: "90vh",
  overflowY: "auto",
  boxShadow: 3,
};

export const modalHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "1.5rem",
  borderBottom: "1px solid",
  borderColor: "divider",
  "& h2": {
    margin: 0,
    color: "text.primary",
  },
};

export const btnClose = {
  background: "none",
  border: "none",
  fontSize: "1.5rem",
  cursor: "pointer",
  color: "text.secondary",
  padding: 0,
};

export const modalBody = {
  padding: "1.5rem",
};

export const osDetails = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
};

export const detailGroup = {
  display: "flex",
  flexDirection: "column",
  "& label": {
    fontWeight: 600,
    color: "text.primary",
    marginBottom: "0.5rem",
  },
  "& p": {
    color: "text.secondary",
    margin: 0,
  },
};
