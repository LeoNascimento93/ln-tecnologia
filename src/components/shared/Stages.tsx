import React from "react";
import { Box, Typography, Divider, Stack, Paper } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import type { Etapa } from "../../types";
import { formatarDataHoraSaoPaulo } from "../../utils/dateFormatter";

type Props = {
  etapas: Etapa[];
  osId?: string;
  isAdmin?: boolean;
  retirarNoLocal?: boolean;
};

const Stages: React.FC<Props> = ({ etapas = [], isAdmin, retirarNoLocal }) => {
  const theme = useTheme();

  const formatarData = (data: any): string => {
    return formatarDataHoraSaoPaulo(data);
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "Aguardando Análise":
        return "#F57C00"; // Orange
      case "Orçamento Enviado":
        return "#1976D2"; // Blue
      case "Solicitar Alteração":
        return "#C62828"; // Red
      case "Orçamento Aprovado":
        return "#388E3C"; // Green
      case "Em Execução":
        return "#7B1FA2"; // Purple
      case "Finalizada":
        return "#2E7D32"; // Dark Green
      case "Cancelada":
        return "#C62828"; // Red
      default:
        return theme.palette.grey[600] ?? "#757575";
    }
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h6" sx={{ marginBottom: 2, fontWeight: "bold" }}>
        Etapas de Execução
      </Typography>
      <Divider sx={{ marginBottom: 2 }} />

      {isAdmin && retirarNoLocal && (
        <Box
          sx={{
            mb: 2,
            p: 1.5,
            backgroundColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(76, 175, 80, 0.1)"
                : "rgba(76, 175, 80, 0.08)",
            borderLeft: "4px solid #4CAF50",
            borderRadius: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              fontWeight: 600,
              color: "#2E7D32",
            }}
          >
            🚚 Retirar no Local
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "textSecondary", display: "block", mt: 0.5 }}
          >
            O técnico irá retirar o equipamento no local do cliente
          </Typography>
        </Box>
      )}

      {etapas && etapas.length > 0 ? (
        <Stack spacing={2} sx={{ marginBottom: 3 }}>
          {etapas.map((etapa: Etapa, index: number) => {
            const statusColor = getStatusColor(etapa.status);

            return (
              <Paper
                key={etapa.id}
                sx={{
                  padding: 2,
                  backgroundColor: theme.palette.background.paper,
                  border: `2px solid ${statusColor}`,
                  borderRadius: "8px",
                  borderLeft: `4px solid ${statusColor}`,
                }}
              >
                <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                  <Box
                    sx={{
                      backgroundColor: statusColor,
                      color: theme.palette.getContrastText(statusColor),
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      flexShrink: 0,
                      minWidth: "32px",
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: "bold", color: statusColor }}
                    >
                      {etapa.status}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      sx={{ mt: 0.5 }}
                    >
                      {formatarData(etapa.dataRealizacao)}
                    </Typography>

                    {etapa.observacao && etapa.observacao.trim() && (
                      <Box
                        sx={{
                          mt: 1.5,
                          p: 1.25,
                          backgroundColor:
                            theme.palette.mode === "dark"
                              ? "rgba(255, 152, 0, 0.15)"
                              : "rgba(255, 152, 0, 0.08)",
                          borderRadius: 1,
                          borderLeft: `4px solid ${statusColor}`,
                          borderTop: `1px solid ${statusColor}`,
                          borderRight: `1px solid ${statusColor}`,
                          borderBottom: `1px solid ${statusColor}`,
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 600,
                            color: statusColor,
                            display: "block",
                            mb: 0.5,
                            textTransform: "uppercase",
                            fontSize: "0.7rem",
                            letterSpacing: "0.5px",
                          }}
                        >
                          📝 Observação
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            fontStyle: "italic",
                            color: theme.palette.text.primary,
                            wordBreak: "break-word",
                          }}
                        >
                          {etapa.observacao}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Box>
              </Paper>
            );
          })}
        </Stack>
      ) : (
        <Typography variant="body2" color="textSecondary">
          Nenhuma etapa registrada ainda.
        </Typography>
      )}
    </Box>
  );
};

export default Stages;
