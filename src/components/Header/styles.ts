export const header = {
  backgroundColor: "background.paper",
  borderBottom: "1px solid",
  borderColor: "divider",
  boxShadow: 1,
  position: "sticky",
  top: 0,
  zIndex: 1000,
  padding: { xs: "0 1rem", md: "0 2rem" },
};

export const headerContent = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: { xs: "0.75rem 0", md: "1rem 0" },
  gap: 2,
};

export const logoSection = {
  display: "flex",
  alignItems: "center",
  gap: 2,
};

export const logoImage = {
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  backgroundColor: "primary.main",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  fontWeight: "bold",
  fontSize: "1.2rem",
};

export const headerLogo = {
  "& a": {
    textDecoration: "none",
    color: "inherit",
    display: "inline-flex",
    alignItems: "center",
    gap: 1,
    width: "auto",
  },
  // ensure logo section takes available space so actions stay right-aligned on mobile
  flex: 1,
  minWidth: 0,
  overflow: "hidden",
  "& h1": {
    fontSize: { xs: "1.1rem", md: "1.5rem" },
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    color: "primary.main",
    margin: 0,
    fontWeight: 600,
  },
};

export const headerNav = {
  display: { xs: "none", md: "flex" },
  alignItems: "center",
  gap: 2,
  "& a": {
    color: "text.primary",
    fontWeight: 500,
    textDecoration: "none",
    transition: "color 0.3s ease",
    "&:hover": {
      color: "primary.main",
    },
  },
};

export const userInfo = {
  color: "text.secondary",
  fontWeight: 500,
  textDecoration: "none",
};

export const btnLogout = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  padding: "0.5rem 1rem",
  borderRadius: "4px",
  cursor: "pointer",
  fontWeight: 500,
  transition: "background-color 0.2s ease",
  "&:hover": {
    backgroundColor: "#c82333",
  },
};

export const themeToggle = {
  background: "none",
  border: "1px solid",
  borderColor: "divider",
  padding: "0.5rem 0.8rem",
  fontSize: "1.2rem",
  cursor: "pointer",
  borderRadius: "4px",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "action.hover",
    borderColor: "primary.main",
  },
};
