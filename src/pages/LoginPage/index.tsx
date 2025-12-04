import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Container, Typography, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { Button, Input, showError, showSuccess } from "../../components/shared";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../../routes";
import * as styles from "./styles";

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("admin@lninformatica.com.br");
  const [senha, setSenha] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const navigate = useNavigate();
  const { login } = useAuth();

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!email.trim()) newErrors.email = "Email é obrigatório";
    if (!senha.trim()) newErrors.senha = "Senha é obrigatória";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await login(email, senha);
      await showSuccess("Sucesso", "Logado com sucesso!");
      navigate(ROUTES.DASHBOARD_CLIENTE);
    } catch (error: any) {
      await showError(
        "Erro ao logar",
        error.message || "Verifique suas credenciais"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 4 }}>
      <Box sx={styles.container}>
        <Box sx={styles.formBox}>
          <Typography variant="h4" sx={styles.title}>
            Login
          </Typography>

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            sx={{ mb: 2 }}
          />

          <Input
            label="Senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            error={errors.senha}
            sx={{ mb: 3 }}
          />

          <Button
            variant="contained"
            fullWidth
            loading={loading}
            onClick={handleLogin}
            sx={{ mb: 2 }}
          >
            Entrar
          </Button>

          <Typography
            variant="body2"
            sx={{ textAlign: "center", color: "text.secondary" }}
          >
            <Link
              component={RouterLink}
              to={ROUTES.CADASTRO}
              sx={{
                color: "primary.main",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Criar conta
            </Link>
            {" • "}
            <Link
              component={RouterLink}
              to={ROUTES.RECUPERAR_SENHA}
              sx={{
                color: "primary.main",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Esqueci a senha
            </Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginPage;
