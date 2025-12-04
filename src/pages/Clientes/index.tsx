import React, { useEffect, useState } from "react";
import { Container, Box, Typography, IconButton, Avatar } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { Card, Loading, EmptyState } from "../../components/shared";
import {
  showConfirm,
  showSuccess,
  showError,
} from "../../components/shared/AlertService";
import * as userService from "../../services/userService";
import * as styles from "./styles";

export const Clientes: React.FC = () => {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await userService.obterClientes();
        setClients(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDelete = async (uid: string, nome?: string) => {
    if (!uid) return;
    const confirmed = await showConfirm(
      "Excluir cliente",
      `Deseja realmente excluir ${
        nome || "este cliente"
      }? Esta ação não pode ser desfeita.`
    );

    if (!confirmed) return;

    try {
      await userService.deleteUser(uid);
      setClients((prev) => prev.filter((c) => c.uid !== uid));
      await showSuccess(
        "Cliente excluído",
        "O cliente foi removido com sucesso."
      );
    } catch (err) {
      console.error(err);
      await showError("Erro", "Falha ao excluir cliente");
    }
  };

  if (loading) return <Loading />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={styles.container}>
        <Typography variant="h4" sx={styles.title}>
          Clientes
        </Typography>

        {clients.length === 0 ? (
          <EmptyState
            title="Nenhum cliente cadastrado"
            description="Ainda não há clientes cadastrados no sistema."
          />
        ) : (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 2 }}>
            {clients.map((c) => (
              <Box key={c.uid} sx={{ width: { xs: "100%", md: "48%" } }}>
                <Card sx={{ p: 2, boxShadow: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                      <Avatar
                        sx={{ bgcolor: "primary.main", width: 48, height: 48 }}
                      >
                        {c.nome
                          ? c.nome.charAt(0).toUpperCase()
                          : c.email
                          ? c.email.charAt(0).toUpperCase()
                          : "?"}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {c.nome || c.email}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "text.secondary" }}
                        >
                          {c.email}
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(c.uid)}
                      aria-label={`Excluir ${c.nome || c.email}`}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>

                  <Box
                    sx={{
                      mt: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 0.5,
                    }}
                  >
                    {c.telefone && (
                      <Typography variant="body2">
                        Telefone: {c.telefone}
                      </Typography>
                    )}
                    {c.endereco && (
                      <Typography variant="body2">
                        Endereço: {c.endereco}
                      </Typography>
                    )}
                    {(c.cidade || c.estado || c.cep) && (
                      <Typography variant="body2">
                        {[c.cidade, c.estado].filter(Boolean).join(" - ")}{" "}
                        {c.cep || ""}
                      </Typography>
                    )}
                  </Box>
                </Card>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Clientes;
