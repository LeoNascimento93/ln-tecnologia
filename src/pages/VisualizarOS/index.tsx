import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Divider,
  TextField,
  Stack,
  Chip,
} from "@mui/material";
import {
  Card,
  Button,
  Loading,
  showSuccess,
  showError,
  showConfirm,
  StatusBadge,
} from "../../components/shared";
import type { OS } from "../../types";
import {
  obterOSPorId,
  atualizarOS,
  deletarOS,
  marcarComoLido,
  aprovarOrcamento,
  solicitarAlteracao,
} from "../../services/osService";
import { formatarDataHoraSaoPaulo } from "../../utils/dateFormatter";
import Stages from "../../components/shared/Stages";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../../routes";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export const VisualizarOS: React.FC = () => {
  const { osId } = useParams<{ osId: string }>();
  const { userProfile } = useAuth();
  const [os, setOs] = useState<(OS & { id: string }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    equipamento: "",
    problema: "",
    descricaoProblema: "",
  });
  const [observacaoTexto, setObservacaoTexto] = useState("");
  const navigate = useNavigate();

  const isOrcamentoExpired = Boolean(
    os?.orcamento?.validade &&
      new Date(os.orcamento.validade).getTime() < Date.now()
  );

  useEffect(() => {
    const fetchOS = async () => {
      if (!osId) {
        await showError("Erro", "ID da OS não encontrado");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const osData = await obterOSPorId(osId);
        if (osData) {
          setOs(osData);
          // mark as read for admin views
          if (userProfile?.tipoUsuario === "admin" && osId) {
            try {
              await marcarComoLido(osId, userProfile.uid);
            } catch (e) {
              // ignore
            }
          }
          setEditData({
            equipamento: osData.equipamento,
            problema: osData.problema,
            descricaoProblema: osData.descricaoProblema,
          });
        } else {
          await showError("Erro", "Ordem de Serviço não encontrada");
          setOs(null);
        }
      } catch (error) {
        console.error("Erro ao buscar OS:", error);
        await showError("Erro", "Falha ao carregar a Ordem de Serviço");
        setOs(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOS();
  }, [osId]);

  const handleSaveEdit = async () => {
    if (!os) return;
    if (!editData.equipamento || !editData.problema) {
      await showError(
        "Erro",
        "Equipamento e tipo de problema são obrigatórios"
      );
      return;
    }

    try {
      await atualizarOS(os.id as string, {
        equipamento: editData.equipamento,
        problema: editData.problema,
        descricaoProblema: editData.descricaoProblema,
      });
      const updated = await obterOSPorId(os.id as string);
      if (updated) setOs(updated);
      setEditMode(false);
      await showSuccess("Sucesso", "Ordem atualizada com sucesso");
    } catch (error: any) {
      console.error("Erro ao atualizar OS:", error);
      await showError("Erro", error?.message || "Falha ao atualizar ordem");
    }
  };

  const handleAprovarOrcamento = async (observacao = "") => {
    if (!os || !osId || !userProfile) return;
    try {
      await aprovarOrcamento(osId, observacao, userProfile.uid);
      const updated = await obterOSPorId(osId);
      if (updated) setOs(updated);
      setObservacaoTexto("");
      await showSuccess("Sucesso", "Orçamento aprovado com etapa registrada");
    } catch (error: any) {
      console.error("Erro ao aprovar orçamento:", error);
      await showError("Erro", error?.message || "Falha ao aprovar orçamento");
    }
  };

  const handleSolicitarAlteracao = async (observacao = "") => {
    if (!os || !osId || !userProfile) return;
    try {
      await solicitarAlteracao(osId, observacao, userProfile.uid);
      const updated = await obterOSPorId(osId);
      if (updated) setOs(updated);
      setObservacaoTexto("");
      await showSuccess("Sucesso", "Solicitação de alteração registrada");
    } catch (error: any) {
      console.error("Erro ao solicitar alteração:", error);
      await showError("Erro", error?.message || "Falha ao solicitar alteração");
    }
  };

  const handleDelete = async () => {
    if (!os) return;
    const ok = await showConfirm(
      "Confirmar",
      "Deseja realmente excluir esta ordem?"
    );
    if (!ok) return;

    try {
      await deletarOS(os.id as string);
      await showSuccess("Sucesso", "Ordem excluída");
      navigate(ROUTES.DASHBOARD_CLIENTE);
    } catch (error: any) {
      console.error("Erro ao deletar OS:", error);
      await showError("Erro", error?.message || "Falha ao excluir ordem");
    }
  };

  const formatarData = (data: any): string => {
    return formatarDataHoraSaoPaulo(data);
  };

  if (loading) {
    return <Loading />;
  }

  if (!os) {
    return (
      <Box sx={{ padding: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          Ordem de Serviço não encontrada
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: { xs: 2, md: 4 }, maxWidth: "100%", margin: "0 20px" }}>
      <Stack spacing={4}>
        {/* Header with Status */}
        <Card sx={{ p: 2, borderRadius: 2, boxShadow: 2 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ flex: 1, minWidth: 220 }}>
              <Typography
                variant="h4"
                sx={{ fontWeight: "700", lineHeight: 1 }}
              >
                Ordem #{os.id?.slice(0, 8) || "---"}
              </Typography>
              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ mt: 0.5 }}
              >
                Criada em {formatarData(os.dataCriacao)}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <StatusBadge status={os.status} variant="solid" size="medium" />
            </Box>
          </Box>

          {/* Actions: Edit / Delete when allowed */}
          <Box
            sx={{ display: "flex", gap: 1, justifyContent: "flex-end", mt: 2 }}
          >
            {userProfile &&
              userProfile.uid === os.clienteId &&
              os.status === "Aguardando Análise" && (
                <>
                  <Button
                    variant="outlined"
                    startIcon={editMode ? undefined : <EditIcon />}
                    onClick={() => setEditMode((s) => !s)}
                  >
                    {editMode ? "Cancelar" : "Editar"}
                  </Button>
                  <Button
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={handleDelete}
                  >
                    Excluir
                  </Button>
                </>
              )}

            {userProfile?.tipoUsuario === "admin" && (
              <>
                <Button
                  variant="outlined"
                  startIcon={editMode ? undefined : <EditIcon />}
                  onClick={() => setEditMode((s) => !s)}
                >
                  {editMode ? "Cancelar" : "Editar"}
                </Button>
                <Button
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={handleDelete}
                >
                  Excluir
                </Button>
              </>
            )}
          </Box>
        </Card>

        {/* Equipment and Problem Information and Budget - Two Column Layout */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: os.status === "Aguardando Análise" ? "1fr" : "2fr 1fr",
            },
            gap: { xs: 2, md: 4 },
          }}
        >
          {/* Equipment and Problem Information */}
          <Card sx={{ p: 2, minHeight: 220 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Informações do Equipamento
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={2}>
              {editMode ? (
                <>
                  <TextField
                    label="Equipamento"
                    fullWidth
                    value={editData.equipamento}
                    onChange={(e) =>
                      setEditData({ ...editData, equipamento: e.target.value })
                    }
                  />
                  <TextField
                    label="Tipo de Problema"
                    fullWidth
                    value={editData.problema}
                    onChange={(e) =>
                      setEditData({ ...editData, problema: e.target.value })
                    }
                  />
                  <TextField
                    label="Descrição Detalhada"
                    fullWidth
                    multiline
                    rows={4}
                    value={editData.descricaoProblema}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        descricaoProblema: e.target.value,
                      })
                    }
                  />
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button onClick={handleSaveEdit}>Salvar</Button>
                    <Button
                      variant="outlined"
                      onClick={() => {
                        setEditMode(false);
                        setEditData({
                          equipamento: os.equipamento,
                          problema: os.problema,
                          descricaoProblema: os.descricaoProblema,
                        });
                      }}
                    >
                      Cancelar
                    </Button>
                  </Box>
                </>
              ) : (
                <>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Equipamento
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: "500" }}>
                      {os.equipamento}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Problema Relatado
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: "500" }}>
                      {os.problema}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Descrição Detalhada
                    </Typography>
                    <Typography variant="body2" sx={{ marginTop: 0.5 }}>
                      {os.descricaoProblema}
                    </Typography>
                  </Box>
                </>
              )}
            </Stack>
          </Card>

          {/* Budget Information - hide entirely when status is 'Aguardando Análise' */}
          {os.status !== "Aguardando Análise" && (
            <Card sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                Orçamento
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {os.orcamento ? (
                <Stack spacing={2}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Valor
                      </Typography>
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: "bold", color: "#4CAF50" }}
                      >
                        R$ {os.orcamento.valor.toFixed(2).replace(".", ",")}
                      </Typography>
                    </Box>
                    {isOrcamentoExpired && (
                      <Chip
                        label="Orçamento Expirado"
                        color="error"
                        size="small"
                        sx={{ ml: 1 }}
                      />
                    )}
                  </Box>
                  <Box>
                    <Typography variant="body2" color="textSecondary">
                      Descrição
                    </Typography>
                    <Typography variant="body2">
                      {os.orcamento.descricao}
                    </Typography>
                  </Box>
                  {os.orcamento.validade && (
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        Válido até
                      </Typography>
                      <Typography variant="body2">
                        {formatarData(os.orcamento.validade)}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  Nenhum orçamento criado ainda
                </Typography>
              )}
              {/* Client actions when there's an orçamento sent */}
              {userProfile?.uid === os.clienteId &&
                os.status === "Orçamento Enviado" &&
                (isOrcamentoExpired ? (
                  <Box
                    sx={{
                      mt: 2,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <Typography color="error" sx={{ fontWeight: 700 }}>
                      Este orçamento expirou em{" "}
                      {os.orcamento?.validade
                        ? formatarData(os.orcamento.validade)
                        : "—"}
                      .
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        justifyContent: "flex-end",
                      }}
                    >
                      <Button
                        variant="outlined"
                        onClick={() => navigate(ROUTES.DASHBOARD_CLIENTE)}
                      >
                        Criar Nova Ordem
                      </Button>
                    </Box>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      mt: 2,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <TextField
                      label="Observação (opcional ao aprovar)"
                      fullWidth
                      multiline
                      rows={2}
                      placeholder="Adicione uma observação (obrigatória para solicitar alteração)"
                      value={observacaoTexto}
                      onChange={(e) => setObservacaoTexto(e.target.value)}
                    />
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        justifyContent: "flex-end",
                      }}
                    >
                      <Button
                        color="error"
                        onClick={async () => {
                          if (!observacaoTexto.trim()) {
                            await showError(
                              "Erro",
                              "Informe a observação para solicitar alteração"
                            );
                            return;
                          }
                          await handleSolicitarAlteracao(observacaoTexto);
                          setObservacaoTexto("");
                        }}
                      >
                        Solicitar Alteração
                      </Button>
                      <Button
                        variant="contained"
                        onClick={async () => {
                          await handleAprovarOrcamento(observacaoTexto);
                          setObservacaoTexto("");
                        }}
                        disabled={isOrcamentoExpired}
                      >
                        Aprovar Orçamento
                      </Button>
                    </Box>
                  </Box>
                ))}
            </Card>
          )}
        </Box>

        <Stages
          etapas={os.etapas || []}
          isAdmin={userProfile?.tipoUsuario === "admin"}
          osId={os.id}
          retirarNoLocal={os.retirarNoLocal}
        />
      </Stack>
    </Box>
  );
};

export default VisualizarOS;
