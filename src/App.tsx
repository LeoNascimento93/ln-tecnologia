import React, { Suspense } from "react";
import { Box } from "@mui/material";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import { Header } from "./components/Header";
import { LandingPage } from "./pages/LandingPage/index";
import { LoginPage } from "./pages/LoginPage";
import { RecuperarSenha } from "./pages/RecuperarSenha";
import { DashboardCliente } from "./pages/DashboardCliente";
import { CriarOS } from "./pages/CriarOS";
import { VisualizarOS } from "./pages/VisualizarOS";
import { DashboardAdmin } from "./pages/DashboardAdmin";
import { Contato } from "./pages/Contato";
import { Perfil } from "./pages/Perfil";
import { Clientes } from "./pages/Clientes";
import * as styles from "./App.styles";
import { ROUTES } from "./routes";

interface PrivateRouteProps {
  children: React.ReactNode;
  requiredRole?: "cliente" | "admin";
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({
  children,
  requiredRole,
}) => {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return (
      <Box sx={styles.loadingPage}>
        <Box sx={styles.spinner} />
        <p>Carregando...</p>
      </Box>
    );
  }

  if (!user || !userProfile) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userProfile.tipoUsuario !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const getDashboardForProfile = (tipo?: string) => {
  if (tipo === "admin") return ROUTES.DASHBOARD_ADMIN || "/admin";
  return ROUTES.DASHBOARD_CLIENTE || "/dashboard-cliente";
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return (
      <Box sx={styles.loadingPage}>
        <Box sx={styles.spinner} />
        <p>Carregando...</p>
      </Box>
    );
  }

  if (user && userProfile) {
    const target = getDashboardForProfile(userProfile.tipoUsuario);
    return <Navigate to={target} replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Header />
        <Box
          component="main"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Suspense
            fallback={
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                }}
              >
                <Box sx={styles.spinner} />
              </Box>
            }
          >
            <Routes>
              <Route
                path={ROUTES.HOME}
                element={
                  <PublicRoute>
                    <LandingPage />
                  </PublicRoute>
                }
              />
              <Route
                path={ROUTES.CADASTRO}
                element={
                  <PublicRoute>
                    <LandingPage />
                  </PublicRoute>
                }
              />
              <Route
                path={ROUTES.LOGIN}
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                }
              />
              <Route
                path={ROUTES.RECUPERAR_SENHA}
                element={
                  <PublicRoute>
                    <RecuperarSenha />
                  </PublicRoute>
                }
              />

              <Route
                path="/dashboard-cliente"
                element={
                  <PrivateRoute requiredRole="cliente">
                    <DashboardCliente />
                  </PrivateRoute>
                }
              />

              <Route
                path={ROUTES.CONTATO}
                element={
                  <PrivateRoute requiredRole="cliente">
                    <Contato />
                  </PrivateRoute>
                }
              />

              <Route
                path={ROUTES.PERFIL}
                element={
                  <PrivateRoute requiredRole="cliente">
                    <Perfil />
                  </PrivateRoute>
                }
              />

              <Route
                path="/criar-os"
                element={
                  <PrivateRoute requiredRole="cliente">
                    <CriarOS />
                  </PrivateRoute>
                }
              />

              <Route
                path={ROUTES.VISUALIZAR_OS}
                element={
                  <PrivateRoute>
                    <VisualizarOS />
                  </PrivateRoute>
                }
              />

              <Route
                path={ROUTES.DASHBOARD_ADMIN}
                element={
                  <PrivateRoute requiredRole="admin">
                    <DashboardAdmin />
                  </PrivateRoute>
                }
              />

              <Route
                path={`${ROUTES.DASHBOARD_ADMIN}/clientes`}
                element={
                  <PrivateRoute requiredRole="admin">
                    <Clientes />
                  </PrivateRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Box>
      </Box>
    </Router>
  );
}

export default App;
