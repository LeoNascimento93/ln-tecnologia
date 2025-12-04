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
  "& p": {
    color: "text.secondary",
    fontSize: "1rem",
    margin: 0,
  },
};

export const actions = {
  marginBottom: "2rem",
  display: "flex",
  gap: "1rem",
  "& .btn": {
    padding: "0.8rem 1.5rem",
  },
};

export const title = {
  fontSize: "1.75rem",
  fontWeight: 700,
  marginBottom: 3,
  color: "text.primary",
};

export const noData = {
  textAlign: "center",
  color: "text.secondary",
  py: 4,
  backgroundColor: "background.paper",
  borderRadius: "8px",
  padding: "4rem 2rem",
  "& h2": {
    color: "text.primary",
    marginBottom: "1rem",
    margin: 0,
  },
  "& p": {
    marginBottom: "2rem",
    margin: 0,
  },
};

export const loading = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "4rem 2rem",
  textAlign: "center",
  "& .spinner": {
    marginBottom: "1rem",
  },
  "& p": {
    color: "text.secondary",
  },
};

export const orderCard = {
  textDecoration: "none",
  color: "inherit",
  cursor: "pointer",
  transition: "all 0.3s ease",
  padding: "1.5rem",
  backgroundColor: "background.paper",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  "&:hover": {
    boxShadow: 3,
    transform: "translateY(-4px)",
  },
};

export const osHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "1rem",
  gap: "1rem",
  "& h3": {
    flex: 1,
    color: "text.primary",
    margin: 0,
  },
};

export const osStatus = {
  padding: "0.4rem 0.8rem",
  borderRadius: "4px",
  color: "white",
  fontSize: "0.8rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
  marginLeft: "1rem",
};

export const osProblema = {
  color: "text.secondary",
  marginBottom: "1rem",
  lineHeight: 1.4,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

export const osInfo = {
  color: "text.tertiary",
  fontSize: "0.85rem",
  marginBottom: "0.5rem",
};

export const osOrcamento = {
  color: "#4caf50",
  fontWeight: 600,
};

export const osFinalizada = {
  color: "text.tertiary",
  marginTop: "0.5rem",
  paddingTop: "0.5rem",
  borderTop: "1px solid",
  borderColor: "divider",
};
