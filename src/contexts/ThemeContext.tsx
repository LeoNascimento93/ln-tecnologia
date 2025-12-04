import React, { createContext, useContext, useState, useEffect } from "react";
import { ThemeProvider, createTheme, CssBaseline, Box } from "@mui/material";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const createAppTheme = (mode: Theme) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: "#dc004e",
      },
      background: {
        default: mode === "dark" ? "#121212" : "#ffffff",
        paper: mode === "dark" ? "#1e1e1e" : "#f5f5f5",
      },
      text: {
        primary: mode === "dark" ? "#ffffff" : "#000000",
        secondary: mode === "dark" ? "#b0bec5" : "#666666",
      },
    },
    typography: {
      fontFamily: "system-ui, Avenir, Helvetica, Arial, sans-serif",
      h3: { fontSize: "2rem", fontWeight: 700 },
      h4: { fontSize: "1.75rem", fontWeight: 700 },
      h5: { fontSize: "1.5rem", fontWeight: 600 },
      h6: { fontSize: "1.25rem", fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          // do not force hidden overflow on html/body/#root — allow the browser to handle scrolling
          html: {
            height: "auto",
            overflow: "visible",
          },
          body: {
            height: "auto",
            margin: 0,
            padding: 0,
            overflow: "visible",
          },
          "#root": {
            display: "flex",
            flexDirection: "column",
            minHeight: "100%",
            overflow: "visible",
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: {
            paddingTop: "24px",
            paddingBottom: "24px",
            display: "flex",
            flexDirection: "column",
            // let the page scroll naturally
            overflow: "visible",
          },
        },
      },
    },
  });

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme;
    return saved || "dark";
  });

  const muiTheme = createAppTheme(theme);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            // don't hide overflow here — allow the page to scroll naturally
            minHeight: "100vh",
            overflow: "visible",
          }}
        >
          {children}
        </Box>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme deve ser usado dentro de AppThemeProvider");
  }
  return context;
};
