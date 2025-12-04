import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
} from "@mui/material";
import {
  Button,
  Card,
  Loading,
  EmptyState,
  showConfirm,
  showSuccess,
  showError,
  StatusBadge,
} from "../../components/shared";
import CreateOSModal from "../../components/CreateOSModal";
import { useAuth } from "../../contexts/AuthContext";
import * as osService from "../../services/osService";
import { formatarDataHoraSaoPaulo } from "../../utils/dateFormatter";
import { ROUTES } from "../../routes";
import type { OS } from "../../types";
import * as styles from "./styles";
import DeleteIcon from "@mui/icons-material/Delete";

export const DashboardCliente: React.FC = () => {
  const [orders, setOrders] = useState<OS[]>([]);
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);
  const [tabValue, setTabValue] = useState<number>(0); // 0: Pendentes, 1: Finalizadas
  const [sortOrder, setSortOrder] = useState<"recente" | "antigo">("recente");
  const [statusFilter, setStatusFilter] = useState<string>("todos");
  const { userProfile } = useAuth();
  const navigate = useNavigate();

  const fetchOrders = async () => {
    if (!userProfile) return;
    setLoading(true);
    try {
      const data = await osService.obterOSDoCliente(userProfile.uid);
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchOrders();
  }, [userProfile]);

  // Filtrar e ordenar
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = [...orders];

    // Filtrar por aba: 0 -> Pendentes (não Finalizada e não Cancelada), 1 -> Finalizadas (Finalizada e Cancelada)
    if (tabValue === 0) {
      filtered = filtered.filter(
        (o) => o.status !== "Finalizada" && o.status !== "Cancelada"
      );
    } else if (tabValue === 1) {
      filtered = filtered.filter(
        (o) => o.status === "Finalizada" || o.status === "Cancelada"
      );
    }

    // Filtrar por status
    if (statusFilter !== "todos") {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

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

    // Ordenar
    filtered.sort((a, b) => {
      const dateA = getTimestamp(a.dataCriacao);
      const dateB = getTimestamp(b.dataCriacao);
      return sortOrder === "recente" ? dateB - dateA : dateA - dateB;
    });

    return filtered;
  }, [orders, sortOrder, statusFilter, tabValue]);

  // Obter lista de status únicos
  const uniqueStatuses = useMemo(() => {
    const statuses = new Set(orders.map((order) => order.status));
    return Array.from(statuses).sort();
  }, [orders]);

  // Options shown in the Status select depend on the current tab
  const statusOptions = useMemo(() => {
    if (tabValue === 1)
      return uniqueStatuses.filter(
        (s) => s === "Finalizada" || s === "Cancelada"
      );
    return uniqueStatuses.filter(
      (s) => s !== "Finalizada" && s !== "Cancelada"
    );
  }, [uniqueStatuses, tabValue]);

  if (loading) return <Loading />;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={styles.container}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={styles.title}>
            Minhas Ordens de Serviço
          </Typography>

          <Button onClick={() => setCreateOpen(true)} sx={{ mb: 3, mr: 10 }}>
            + Nova Ordem
          </Button>
        </Box>

        <CreateOSModal
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          onCreated={fetchOrders}
        />

        <Tabs
          value={tabValue}
          onChange={(_, val) => {
            setTabValue(val);
            setStatusFilter("todos");
          }}
          sx={{ mb: 2 }}
        >
          <Tab label="Pendentes" />
          <Tab label="Finalizadas" />
        </Tabs>

        {/* Filtros */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 3,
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

        {/* Grid de Cards */}
        {filteredAndSortedOrders.length === 0 ? (
          <Box sx={{ mt: 2 }}>
            <EmptyState
              title="Nenhuma ordem encontrada"
              description="Você ainda não possui ordens de serviço. Crie uma nova para começar."
              actionLabel="Criar Ordem"
              onAction={() => setCreateOpen(true)}
            />
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            {filteredAndSortedOrders.map((order) => (
              <Card
                key={order.id}
                onClick={() =>
                  navigate(
                    ROUTES.VISUALIZAR_OS.replace(":osId", order.id || "")
                  )
                }
                sx={styles.orderCard}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="h6" sx={{ wordBreak: "break-word" }}>
                      {order.equipamento}
                    </Typography>
                    <Box sx={{ mt: 1, mb: 1 }}>
                      <StatusBadge
                        status={order.status}
                        variant="solid"
                        size="small"
                      />
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{ display: "block", mb: 0.5 }}
                    >
                      📅 Criada:{" "}
                      {order.dataCriacao
                        ? formatarDataHoraSaoPaulo(order.dataCriacao)
                        : "Data inválida"}
                    </Typography>
                    {order.dataFinalizacao && (
                      <Typography variant="caption" sx={{ display: "block" }}>
                        ✅ Finalizada:{" "}
                        {formatarDataHoraSaoPaulo(order.dataFinalizacao)}
                      </Typography>
                    )}
                  </Box>

                  {/* Delete quick-action for owner when Aguardando Análise */}
                  {userProfile?.uid === order.clienteId &&
                    order.status === "Aguardando Análise" && (
                      <IconButton
                        aria-label="excluir"
                        color="error"
                        onClick={async (e) => {
                          e.stopPropagation();
                          const ok = await showConfirm(
                            "Confirmar",
                            "Deseja realmente excluir esta ordem?"
                          );
                          if (!ok) return;
                          try {
                            await osService.deletarOS(order.id || "");
                            await showSuccess("Sucesso", "Ordem excluída");
                            fetchOrders();
                          } catch (err: any) {
                            console.error(err);
                            await showError(
                              "Erro",
                              err?.message || "Falha ao excluir ordem"
                            );
                          }
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                </Box>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default DashboardCliente;
