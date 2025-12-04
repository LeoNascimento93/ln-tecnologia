export const container = {
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

export const hero = {
  background: "linear-gradient(135deg, #1976d2, #1565c0)",
  color: "white",
  padding: "4rem 0",
  textAlign: "center",
  marginBottom: "3rem",
  "& h1": {
    fontSize: "2.5rem",
    marginBottom: "1rem",
    margin: 0,
  },
  "& p": {
    fontSize: "1.2rem",
    opacity: 0.95,
  },
};

export const content = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "3rem",
  marginBottom: "4rem",
};

export const infoSection = {
  "& h2": {
    fontSize: "2rem",
    marginBottom: "2rem",
    color: "text.primary",
  },
};

export const infoCards = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "1.5rem",
};

export const infoCard = {
  backgroundColor: "background.paper",
  padding: "1.5rem",
  borderRadius: "8px",
  borderLeft: "4px solid",
  borderColor: "primary.main",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: 3,
  },
  "& h3": {
    fontSize: "1.2rem",
    marginBottom: "0.5rem",
    color: "primary.main",
    margin: "0 0 0.5rem 0",
  },
  "& p": {
    color: "text.secondary",
    lineHeight: 1.6,
    margin: 0,
  },
};

export const formSection = {
  backgroundColor: "background.paper",
  padding: "2rem",
  borderRadius: "8px",
  boxShadow: 1,
  "& h2": {
    fontSize: "2rem",
    marginBottom: "2rem",
    color: "text.primary",
  },
};

export const formContainer = {
  "& form": {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
};

export const formRow = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "1rem",
};

export const title = {
  fontSize: "2rem",
  fontWeight: 700,
  marginBottom: 2,
  textAlign: "center",
  color: "text.primary",
};

export const loginLink = {
  textAlign: "center",
  marginTop: "1rem",
  "& a": {
    color: "primary.main",
    textDecoration: "none",
    fontWeight: 600,
    "&:hover": {
      textDecoration: "underline",
    },
  },
};

export const demoInfo = {
  backgroundColor: "rgba(25, 118, 210, 0.08)",
  padding: 2,
  borderRadius: "4px",
  borderLeft: "4px solid #17a2b8",
  color: "text.secondary",
  fontSize: "0.9rem",
  lineHeight: 1.6,
};
