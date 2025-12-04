export const loadingPage = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  gap: 2,
  "& p": {
    color: "text.secondary",
  },
};

export const spinner = {
  width: "40px",
  height: "40px",
  border: "4px solid",
  borderColor: "divider",
  borderTopColor: "primary.main",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
  "@keyframes spin": {
    "0%": { transform: "rotate(0deg)" },
    "100%": { transform: "rotate(360deg)" },
  },
};
