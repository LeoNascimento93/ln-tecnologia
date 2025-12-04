import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Collapse,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Card,
  Loading,
  Button,
  Input,
  EmptyState,
  showSuccess,
  showError,
  StatusBadge,
} from "../../components/shared";
import Stages from "../../components/shared/Stages";
import * as osService from "../../services/osService";
import { getUserById } from "../../services/userService";
import { useAuth } from "../../contexts/AuthContext";
import { formatarDataHoraSaoPaulo } from "../../utils/dateFormatter";

const styles = {
  container: { width: "100%" },
  title: { mb: 2 },
  orderCard: { p: 2 },
  detailCard: { p: 2 },
};

const STATUS_VALUES: Array<osService.OS["status"]> = [
  "Aguardando Análise",
  "Orçamento Enviado",
  "Orçamento Aprovado",
  "Em Execução",
  "Finalizada",
  "Cancelada",
];

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Typography
    variant="caption"
    sx={{ color: "text.secondary", display: "block" }}
  >
    {children}
  </Typography>
);

export const DashboardAdmin: React.FC = () => {
  const [orders, setOrders] = useState<osService.OS[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [sortOrder, setSortOrder] = useState<"recente" | "antigo">("recente");
  const [statusFilter, setStatusFilter] = useState<string>("todos");
  const [selectedOrder, setSelectedOrder] = useState<osService.OS | null>(null);
  const [selectedClient, setSelectedClient] = useState<any | null>(null);
  const [clientsById, setClientsById] = useState<Record<string, any>>({});
  const [orcamento, setOrcamento] = useState({ valor: "", descricao: "" });
  const [selectedStatus, setSelectedStatus] = useState<
    osService.OS["status"] | string
  >("");
  const [observacao, setObservacao] = useState("");
  const { userProfile } = useAuth();

  // UI: per-card expansion and per-card input state
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [statusById, setStatusById] = useState<Record<string, string>>({});
  const [observacaoById, setObservacaoById] = useState<Record<string, string>>(
    {}
  );
  const [orcamentoById, setOrcamentoById] = useState<
    Record<string, { valor: string; descricao: string }>
  >({});

  useEffect(() => {
    (async () => {
      setLoading(true);
      await fetchOrdersInternal();
      setLoading(false);
    })();
  }, []);

  const fetchOrdersInternal = async () => {
    try {
      const data = await osService.obterTodasAsOS();
      setOrders(data);

      // Fetch client profiles for the orders (unique ids)
      const ids = Array.from(new Set(data.map((d) => d.clienteId)));
      const map: Record<string, any> = {};
      await Promise.all(
        ids.map(async (id) => {
          try {
            const u = await getUserById(id);
            if (u) map[id] = u;
          } catch (err) {
            // ignore individual failures
          }
        })
      );
      setClientsById(map);
    } catch (error) {
      await showError("Erro", "Não foi possível carregar ordens");
    }
  };

  // Função helper para converter data para timestamp
  const getTimestamp = (date: any): number => {
    if (!date) return 0;
    if (typeof date === "object" && "toDate" in date) {
      return (date as any).toDate().getTime();
    } else if (typeof date === "number") {
      return date;
    } else {
      return new Date(date).getTime();
    }
  };

  // Filtrar por tab e aplicar ordenação e filtro de status
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = [...orders];

    // After removing "Todas as Ordens" tab, tabs are:
    // 0 -> Pendentes, 1 -> Finalizadas
    if (tabValue === 0) {
      // Pendentes: not finalizada and not cancelada
      filtered = filtered.filter(
        (o) => o.status !== "Finalizada" && o.status !== "Cancelada"
      );
    } else if (tabValue === 1) {
      // Finalizadas and Canceladas
      filtered = filtered.filter(
        (o) => o.status === "Finalizada" || o.status === "Cancelada"
      );
    }

    // Filtrar por status específico
    if (statusFilter !== "todos") {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    // Ordenar
    filtered.sort((a, b) => {
      const dateA = getTimestamp(a.dataCriacao);
      const dateB = getTimestamp(b.dataCriacao);
      return sortOrder === "recente" ? dateB - dateA : dateA - dateB;
    });

    return filtered;
  }, [orders, tabValue, sortOrder, statusFilter]);

  // Options shown in the Status select depend on the current tab
  const statusOptions = useMemo(() => {
    // 1 -> Finalizadas tab
    if (tabValue === 1) return ["Finalizada", "Cancelada"];
    // Pendentes: all except Finalizada and Cancelada
    return STATUS_VALUES.filter((s) => s !== "Finalizada" && s !== "Cancelada");
  }, [tabValue]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchOrdersInternal();
    } finally {
      setRefreshing(false);
    }
  };

  const toggleExpand = async (orderId?: string, order?: osService.OS) => {
    if (!orderId) return;
    setExpandedIds((prev) => {
      const isOpen = !!prev[orderId];
      if (isOpen) return { ...prev, [orderId]: false };
      // open this panel and close others (single-open mode)
      return { [orderId]: true };
    });
    // initialize per-card inputs when opening
    if (order) {
      setStatusById((s) => ({
        ...s,
        [order.id!]: s[order.id!] ?? order.status,
      }));
      setObservacaoById((s) => ({ ...s, [order.id!]: s[order.id!] ?? "" }));
      setOrcamentoById((s) => ({
        ...s,
        [order.id!]: s[order.id!] ?? { valor: "", descricao: "" },
      }));
    }

    // If admin opened the panel, mark as read and refresh that single order from backend
    if (order && userProfile?.tipoUsuario === "admin" && userProfile.uid) {
      try {
        await osService.marcarComoLido(order.id!, userProfile.uid);
      } catch (e) {
        console.warn("Erro marcando como lido", e);
      }

      try {
        const updated = await osService.obterOSPorId(orderId);
        if (updated) {
          setOrders((prev) =>
            prev.map((o) => (o.id === orderId ? updated : o))
          );
        }
      } catch (e) {
        console.warn("Erro ao buscar OS atualizada", e);
      }
    }
  };

  const handleEnviarForOrder = async (order: osService.OS) => {
    if (!order || !userProfile) return;
    const id = order.id!;
    try {
      const localStatus = statusById[id] ?? order.status;
      const obs = (observacaoById[id] || "").trim();

      // If sending an orçamento, require valor
      if (localStatus === "Orçamento Enviado") {
        const valorRaw = (orcamentoById[id]?.valor || "").toString();
        const parsed = parseFloat(
          valorRaw.toString().replace(/\./g, "").replace(/,/, ".")
        );
        if (!parsed || isNaN(parsed)) {
          await showError("Erro", "Informe um valor válido para o orçamento");
          return;
        }
        const newOrcamento: osService.Orcamento = {
          valor: parsed,
          descricao: orcamentoById[id]?.descricao || obs || "",
          dataCriacao: new Date().toISOString(),
          validade: new Date(
            Date.now() + 3 * 24 * 60 * 60 * 1000
          ).toISOString(),
        };
        // adicionarOrcamento already creates the etapa automatically
        await osService.adicionarOrcamento(
          id,
          newOrcamento,
          obs,
          userProfile.uid
        );
        await showSuccess("Sucesso", "Orçamento enviado com sucesso!");
      } else if (localStatus === "Em Execução") {
        // iniciarExecucao already creates etapa
        await osService.iniciarExecucao(id, obs, userProfile.uid);
        await showSuccess("Sucesso", "Execução iniciada sucesso!");
      } else if (localStatus === "Finalizada") {
        // finalizarOSComEtapa already creates etapa
        await osService.finalizarOSComEtapa(id, obs, userProfile.uid);
        await showSuccess("Sucesso", "Ordem finalizada sucesso!");
      } else if (localStatus === "Cancelada") {
        // cancelarOSComEtapa already creates etapa
        await osService.cancelarOSComEtapa(id, obs, userProfile.uid);
        await showSuccess("Sucesso", "Ordem cancelada sucesso!");
      } else {
        // For other statuses, just update (shouldn't happen normally)
        await osService.atualizarOS(id, { status: localStatus });
        await showSuccess("Sucesso", "Alterações salvas");
      }

      // refresh
      await fetchOrdersInternal();
      const updated = await osService.obterOSPorId(id);
      // keep expanded open
      setExpandedIds((s) => ({ ...s, [id]: true }));
      if (updated) {
        // update local caches
        setClientsById((prev) => ({ ...prev }));
      }
      // clear per-card inputs
      setOrcamentoById((s) => ({ ...s, [id]: { valor: "", descricao: "" } }));
      setObservacaoById((s) => ({ ...s, [id]: "" }));
    } catch (error: any) {
      console.error("Erro ao enviar:", error);
      await showError("Erro", error?.message || "Falha ao enviar alterações");
    }
  };

  if (loading) return <Loading />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={styles.container as any}>
        <Typography variant="h4" sx={styles.title}>
          Painel Administrativo
        </Typography>

        <Tabs
          value={tabValue}
          onChange={(_, val) => {
            setTabValue(val);
            // Close any open details when switching tabs
            setSelectedOrder(null);
            setSelectedClient(null);
            setOrcamento({ valor: "", descricao: "" });
            // Reset filters when changing tabs
            setStatusFilter("todos");
          }}
        >
          <Tab label="Pendentes" />
          <Tab label="Finalizadas" />
        </Tabs>

        {/* Filtros e Ordenação */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 3,
            mt: 2,
            flexWrap: "wrap",
            alignItems: "flex-end",
          }}
        >
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Ordenar por</InputLabel>
            <Select
              value={sortOrder}
              label="Ordenar por"
              onChange={(e) =>
                setSortOrder(e.target.value as "recente" | "antigo")
              }
            >
              <MenuItem value="recente">Mais Recente</MenuItem>
              <MenuItem value="antigo">Mais Antigo</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="todos">Todos os Status</MenuItem>
              {statusOptions.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {filteredAndSortedOrders.length} resultado
            {filteredAndSortedOrders.length !== 1 ? "s" : ""}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr" },
            gap: 3,
            mt: 2,
            alignItems: "start",
          }}
        >
          <Box>
            {filteredAndSortedOrders.length === 0 ? (
              <EmptyState
                title="Nenhuma ordem encontrada"
                description="Ainda não existem ordens registradas no sistema com estes filtros."
                actionLabel="Atualizar"
                onAction={handleRefresh}
                actionLoading={refreshing}
              />
            ) : (
              <Box sx={{ display: "grid", gap: 2 }}>
                {filteredAndSortedOrders.map((order) => {
                  const client = clientsById[order.clienteId];

                  const clientName = client ? client.nome : null;
                  const clientPhone = client ? client.telefone : null;

                  return (
                    <Box key={order.id}>
                      <Card
                        sx={{
                          p: 3,
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                          transition: "all 0.2s",
                          "&:hover": {
                            boxShadow: 3,
                          },
                        }}
                      >
                        {/* Header Row with Equipamento on Left, Status + Detalhes on Right */}
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          {/* Equipamento on Left */}
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 700,
                              }}
                              noWrap
                            >
                              {order.equipamento}
                            </Typography>
                          </Box>

                          {/* Status Badge on Right */}
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <StatusBadge
                              status={order.status}
                              variant="solid"
                              size="medium"
                            />
                          </Box>
                        </Box>

                        {/* Info Grid - Cliente, Telefone, Email, Data */}
                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns: {
                              xs: "1fr",
                              md: "2fr 1fr 1fr 1fr",
                            },
                            gap: 2,
                            pb: 2,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                          }}
                        >
                          {/* Cliente Info */}
                          {client && (
                            <Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: "block",
                                  color: "text.secondary",
                                  fontWeight: 600,
                                  fontSize: "0.7rem",
                                  mb: 0.5,
                                  textTransform: "uppercase",
                                }}
                              >
                                Cliente
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 500 }}
                                noWrap
                              >
                                {clientName}
                              </Typography>
                            </Box>
                          )}

                          {/* Telefone */}
                          {client && (
                            <Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: "block",
                                  color: "text.secondary",
                                  fontWeight: 600,
                                  fontSize: "0.7rem",
                                  mb: 0.5,
                                  textTransform: "uppercase",
                                }}
                              >
                                Telefone
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 500 }}
                                noWrap
                              >
                                {clientPhone}
                              </Typography>
                            </Box>
                          )}

                          {/* Email */}
                          {client && (
                            <Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: "block",
                                  color: "text.secondary",
                                  fontWeight: 600,
                                  fontSize: "0.7rem",
                                  mb: 0.5,
                                  textTransform: "uppercase",
                                }}
                              >
                                Email
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 500 }}
                                noWrap
                              >
                                {client.email}
                              </Typography>
                            </Box>
                          )}

                          {/* Data Criação */}
                          {order.dataCriacao && (
                            <Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: "block",
                                  color: "text.secondary",
                                  fontWeight: 600,
                                  fontSize: "0.7rem",
                                  mb: 0.5,
                                  textTransform: "uppercase",
                                }}
                              >
                                Criada em
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ fontWeight: 500 }}
                              >
                                {formatarDataHoraSaoPaulo(order.dataCriacao)}
                              </Typography>
                            </Box>
                          )}
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                          onClick={() => toggleExpand(order.id)}
                        >
                          <ExpandMoreIcon
                            sx={{
                              transform: !!expandedIds[order.id!]
                                ? "rotate(180deg)"
                                : null,
                              fontSize: 28,
                              opacity: 0.6,
                            }}
                          />
                        </Box>
                      </Card>

                      {/* Expanded details panel rendered below the card (keeps card intact) */}
                      <Collapse
                        in={!!expandedIds[order.id!]}
                        timeout="auto"
                        unmountOnExit
                      >
                        <Box sx={{ mt: 1, width: "100%" }}>
                          <Card
                            sx={{
                              p: 2,
                              borderTopLeftRadius: 0,
                              borderTopRightRadius: 0,
                              boxShadow: 3,
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                              }}
                            >
                              <IconButton
                                size="small"
                                onClick={() => toggleExpand(order.id)}
                              >
                                <CloseIcon />
                              </IconButton>
                            </Box>
                            <Typography variant="subtitle2">
                              Equipamento
                            </Typography>
                            <Typography>{order.equipamento}</Typography>

                            <Typography variant="subtitle2" sx={{ mt: 1 }}>
                              Problema
                            </Typography>
                            <Typography>{order.problema}</Typography>

                            <Typography variant="subtitle2" sx={{ mt: 1 }}>
                              Descrição
                            </Typography>
                            <Typography sx={{ mb: 1 }}>
                              {order.descricaoProblema}
                            </Typography>

                            <Box sx={{ mt: 2 }}>
                              <FormControl fullWidth>
                                <InputLabel id={`status-select-${order.id}`}>
                                  Status
                                </InputLabel>
                                <Select
                                  labelId={`status-select-${order.id}`}
                                  value={statusById[order.id!] ?? order.status}
                                  label="Status"
                                  onChange={(e) =>
                                    setStatusById((prev) => ({
                                      ...prev,
                                      [order.id!]: e.target.value as any,
                                    }))
                                  }
                                >
                                  {STATUS_VALUES.map((s) => (
                                    <MenuItem key={s} value={s}>
                                      {s}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Box>

                            <Box sx={{ mt: 2 }}>
                              {(statusById[order.id!] ?? order.status) ===
                              "Orçamento Enviado" ? (
                                <>
                                  <Input
                                    label="Valor (R$)"
                                    type="text"
                                    value={
                                      orcamentoById[order.id!]?.valor ?? ""
                                    }
                                    onChange={(e) =>
                                      setOrcamentoById((prev) => ({
                                        ...prev,
                                        [order.id!]: {
                                          ...(prev[order.id!] || {
                                            valor: "",
                                            descricao: "",
                                          }),
                                          valor: e.target.value,
                                        },
                                      }))
                                    }
                                    sx={{ my: 2 }}
                                    placeholder="0,00"
                                  />
                                  <Input
                                    label="Descrição do Orçamento"
                                    multiline
                                    rows={3}
                                    value={
                                      orcamentoById[order.id!]?.descricao ??
                                      observacaoById[order.id!] ??
                                      ""
                                    }
                                    onChange={(e) =>
                                      setOrcamentoById((prev) => ({
                                        ...prev,
                                        [order.id!]: {
                                          ...(prev[order.id!] || {
                                            valor: "",
                                            descricao: "",
                                          }),
                                          descricao: e.target.value,
                                        },
                                      }))
                                    }
                                    sx={{ mb: 2 }}
                                  />
                                </>
                              ) : (
                                <Input
                                  label="Observação (opcional)"
                                  multiline
                                  rows={4}
                                  placeholder="Adicione uma observação sobre esta mudança de status (opcional)"
                                  value={observacaoById[order.id!] ?? ""}
                                  onChange={(e) =>
                                    setObservacaoById((prev) => ({
                                      ...prev,
                                      [order.id!]: e.target.value,
                                    }))
                                  }
                                  sx={{ my: 2 }}
                                />
                              )}

                              <Box sx={{ display: "flex", gap: 1 }}>
                                <Button
                                  variant="contained"
                                  onClick={() => handleEnviarForOrder(order)}
                                  sx={{ mr: 1 }}
                                >
                                  Enviar
                                </Button>
                                <Button
                                  variant="outlined"
                                  onClick={() => toggleExpand(order.id)}
                                >
                                  Fechar
                                </Button>
                              </Box>
                            </Box>
                          </Card>
                        </Box>
                        <Box sx={{ mt: 1 }}>
                          <Stages
                            etapas={order.etapas || []}
                            isAdmin={userProfile?.tipoUsuario === "admin"}
                            osId={order.id}
                            retirarNoLocal={order.retirarNoLocal}
                          />
                        </Box>
                      </Collapse>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default DashboardAdmin;
