export const container = {
  width: "100%",
  padding: "2rem 0",
  minHeight: "80vh",
};

export const formHeader = {
  textAlign: "center",
  marginBottom: "3rem",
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

export const formContainer = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "background.paper",
  borderRadius: "8px",
  padding: "2rem",
  boxShadow: 1,
  "& form": {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
};

export const formGroup = {
  display: "flex",
  flexDirection: "column",
  "& label": {
    marginBottom: "0.5rem",
    fontWeight: 500,
    color: "text.primary",
  },
  "& input, & textarea, & select": {
    padding: "0.8rem",
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "4px",
    backgroundColor: "background.default",
    color: "text.primary",
    fontFamily: "inherit",
    fontSize: "1rem",
    transition: "border-color 0.2s ease",
    "&:focus": {
      outline: "none",
      borderColor: "primary.main",
      boxShadow: "0 0 0 3px rgba(25, 118, 210, 0.1)",
    },
  },
  "& textarea": {
    resize: "vertical",
    minHeight: "120px",
  },
};

export const formActions = {
  display: "flex",
  gap: "1rem",
  justifyContent: "center",
  marginTop: "1rem",
  "& .btn": {
    flex: 1,
    padding: "0.8rem",
    fontWeight: 600,
  },
};

export const title = {
  fontSize: "1.75rem",
  fontWeight: 700,
  marginBottom: 3,
  color: "text.primary",
};
