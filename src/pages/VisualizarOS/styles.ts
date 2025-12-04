export const container = {
  padding: "2rem 0",
  minHeight: "80vh",
};

export const btnVoltar = {
  background: "none",
  border: "none",
  color: "primary.main",
  fontSize: "1rem",
  cursor: "pointer",
  marginBottom: "1rem",
  fontWeight: 500,
  transition: "color 0.2s ease",
  padding: 0,
  "&:hover": {
    color: "primary.dark",
  },
};

export const osPage = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: "2rem",
};

export const osMain = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
};

export const osHeaderDetail = {
  backgroundColor: "background.paper",
  padding: "2rem",
  borderRadius: "8px",
  boxShadow: 1,
};

export const headerInfo = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "1rem",
  marginBottom: "1.5rem",
  "& h1": {
    margin: 0,
    fontSize: "2rem",
    color: "text.primary",
    flex: 1,
  },
};

export const statusBadge = {
  padding: "0.5rem 1rem",
  borderRadius: "4px",
  color: "white",
  fontWeight: 600,
  whiteSpace: "nowrap",
  alignSelf: "flex-start",
};

export const headerMeta = {
  display: "flex",
  gap: "2rem",
};

export const metaItem = {
  display: "flex",
  flexDirection: "column",
  "& small": {
    color: "text.secondary",
    fontSize: "0.85rem",
    marginBottom: "0.25rem",
  },
  "& strong": {
    color: "text.primary",
  },
};

export const osSection = {
  backgroundColor: "background.default",
  border: "1px solid",
  borderColor: "divider",
  borderRadius: "8px",
  padding: "1.5rem",
  "& h2": {
    fontSize: "1.3rem",
    marginBottom: "1rem",
    color: "text.primary",
    margin: 0,
  },
};

export const sectionContent = {
  color: "text.secondary",
  "& p": {
    marginBottom: "0.75rem",
    lineHeight: 1.6,
  },
};

export const orcamentoSection = {
  background: "linear-gradient(135deg, background.paper, background.default)",
  borderLeft: "4px solid",
  borderColor: "#4caf50",
};

export const orcamentoContent = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "1.5rem",
};

export const orcamentoItem = {
  display: "flex",
  flexDirection: "column",
  "& label": {
    fontWeight: 600,
    color: "text.secondary",
    fontSize: "0.85rem",
    marginBottom: "0.5rem",
  },
  "& strong": {
    color: "text.primary",
    fontSize: "1.1rem",
  },
  "& .valor": {
    color: "#4caf50",
    fontSize: "1.5rem",
  },
  "& p": {
    color: "text.tertiary",
    margin: 0,
  },
};

export const orcamentoActions = {
  gridColumn: "1 / -1",
  display: "flex",
  gap: "1rem",
};

export const etapasList = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

export const etapaItem = {
  padding: "1rem",
  marginBottom: "0.75rem",
  borderLeft: "4px solid",
  borderColor: "primary.main",
  backgroundColor: "background.default",
  borderRadius: "4px",
  "& h3": {
    margin: "0 0 0.5rem 0",
    fontSize: "1rem",
    color: "text.primary",
  },
  "& p": {
    margin: 0,
    color: "text.secondary",
    fontSize: "0.9rem",
  },
};
