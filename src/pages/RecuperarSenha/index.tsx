import React, { useState } from "react";
import { Box, Typography, Container } from "@mui/material";
import { Button, Input, showSuccess, showError } from "../../components/shared";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export const RecuperarSenha: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await resetPassword(email);
      showSuccess("Sucesso", "Email de recuperação enviado!");
    } catch (error: any) {
      showError("Erro", error.message || "Erro ao enviar email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Box
        sx={{
          backgroundColor: "background.paper",
          p: 4,
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 2, fontWeight: "bold", textAlign: "center" }}
        >
          Recuperar Senha
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 2 }}>
          <Button variant="text" onClick={() => navigate(-1)}>
            ← Voltar
          </Button>
        </Box>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 3 }}
        />
        <Button
          variant="contained"
          fullWidth
          loading={loading}
          onClick={handleSubmit}
        >
          Enviar Email de Recuperação
        </Button>
      </Box>
    </Container>
  );
};

export default RecuperarSenha;
