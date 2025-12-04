import React, { useState } from "react";
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../../routes";
import logo from "../../assets/logo.png";
import * as styles from "./styles";

export const Header: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, userProfile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate(ROUTES.HOME, { replace: true });
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  const buildLinks = () => {
    const links: Array<{ label: string; to?: string; onClick?: () => void }> =
      [];
    if (user && userProfile) {
      if (userProfile.tipoUsuario === "cliente") {
        links.push({ label: "Minhas OS", to: ROUTES.DASHBOARD_CLIENTE });
        links.push({ label: "Contato", to: ROUTES.CONTATO });
        links.push({ label: "Perfil", to: ROUTES.PERFIL });
      }
      if (userProfile.tipoUsuario === "admin") {
        links.push({ label: "Gerenciar OS", to: ROUTES.DASHBOARD_ADMIN });
        links.push({
          label: "Clientes",
          to: `${ROUTES.DASHBOARD_ADMIN}/clientes`,
        });
      }
      links.push({ label: "Sair", onClick: handleLogout });
    } else {
      // When not logged in we do not expose navigation links in header.
      // The header will only show the theme toggle.
    }

    return links;
  };

  return (
    <Box component="header" sx={styles.header}>
      <Box sx={styles.headerContent}>
        <Box sx={styles.headerLogo}>
          <Link to="/">
            <Box sx={styles.logoImage}>
              <Box
                component="img"
                src={logo}
                alt="LN"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>
            <h1>LN Tecnologia</h1>
          </Link>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Desktop nav */}
          <Box component="nav" sx={styles.headerNav}>
            {/* Desktop nav: only show links when logged in */}
            {user && userProfile ? (
              <>
                {userProfile.tipoUsuario === "cliente" && (
                  <>
                    <Link to={ROUTES.DASHBOARD_CLIENTE}>Minhas OS</Link>
                    <Link to={ROUTES.CONTATO}>Contato</Link>
                    <Link to={ROUTES.PERFIL}>Perfil</Link>
                  </>
                )}
                {userProfile.tipoUsuario === "admin" && (
                  <>
                    <Link to={ROUTES.DASHBOARD_ADMIN}>Gerenciar OS</Link>
                    <Link to={`${ROUTES.DASHBOARD_ADMIN}/clientes`}>
                      Clientes
                    </Link>
                  </>
                )}
                <Box
                  component="button"
                  onClick={handleLogout}
                  sx={styles.btnLogout}
                >
                  Sair
                </Box>
              </>
            ) : null}

            <Box
              component="button"
              onClick={toggleTheme}
              sx={{
                display: { xs: "none", md: "inline-flex" },
                ...styles.themeToggle,
              }}
              title={`Mudar para tema ${
                theme === "light" ? "escuro" : "claro"
              }`}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </Box>
          </Box>

          {/* Mobile actions: theme toggle and hamburger on right (visible only on xs) */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton
              onClick={toggleTheme}
              sx={{ color: "text.primary" }}
              aria-label={`Mudar para tema ${
                theme === "light" ? "escuro" : "claro"
              }`}
              size="large"
              title={`Mudar para tema ${
                theme === "light" ? "escuro" : "claro"
              }`}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </IconButton>

            {/* Only show menu button on mobile when logged in */}
            {user && userProfile && (
              <IconButton
                onClick={openDrawer}
                sx={{ color: "text.primary" }}
                aria-label="menu"
                size="large"
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>

          {/* Mobile drawer */}
          {user && userProfile && (
            <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer}>
              <Box
                sx={{ width: 260 }}
                role="presentation"
                onClick={closeDrawer}
              >
                <List>
                  {buildLinks().map((l) => (
                    <ListItem key={l.label} disablePadding>
                      {l.to ? (
                        <ListItemButton component={Link} to={l.to}>
                          <ListItemText primary={l.label} />
                        </ListItemButton>
                      ) : (
                        <ListItemButton
                          onClick={() => {
                            l.onClick?.();
                          }}
                        >
                          <ListItemText primary={l.label} />
                        </ListItemButton>
                      )}
                    </ListItem>
                  ))}
                </List>
                <Divider />
              </Box>
            </Drawer>
          )}
        </Box>
      </Box>
    </Box>
  );
};
