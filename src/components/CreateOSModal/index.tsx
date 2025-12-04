import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Box,
  IconButton,
  FormControlLabel,
  Switch,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Button, Input, Card, showSuccess, showError } from "../shared";
import { translateFirebaseError } from "../../utils/firebaseErrors";
import { useAuth } from "../../contexts/AuthContext";
import * as osService from "../../services/osService";

const EQUIPAMENTOS = [
  "Computador",
  "Notebook",
  "Impressora",
  "Rede",
  "Software",
  "Outro",
];

const PROBLEMAS_MAP: Record<string, string[]> = {
  Computador: [
    "Não liga",
    "Lento / desempenho ruim",
    "Tela azul / travamento",
    "Problemas de áudio",
    "Não conecta à rede",
    "Outro",
  ],
  Notebook: [
    "Não liga",
    "Bateria viciada / não carrega",
    "Superaquecimento",
    "Tela rachada / sem imagem",
    "Teclado ou touchpad com problema",
    "Outro",
  ],
  Impressora: [
    "Não imprime",
    "Atolamento de papel",
    "Problema de tinta / toner",
    "Driver / conexão",
    "Impressões com falhas",
    "Outro",
  ],
  Rede: [
    "Sem internet",
    "Wi-Fi instável",
    "Configuração de roteador",
    "Cabo danificado",
    "Velocidade lenta",
    "Outro",
  ],
  Software: [
    "Erro na aplicação",
    "Instalação / atualização",
    "Licença / ativação",
    "Perda de dados / backup",
    "Configuração / integração",
    "Outro",
  ],
  Outro: ["Descrição geral"],
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

export const CreateOSModal: React.FC<Props> = ({
  open,
  onClose,
  onCreated,
}) => {
  const [formData, setFormData] = useState({
    equipamento: "",
    problema: "",
    descricaoProblema: "",
    retirarNoLocal: false,
  });
  const [loading, setLoading] = useState(false);
  const { userProfile } = useAuth();

  const handleCreate = async () => {
    if (!userProfile || !formData.equipamento || !formData.problema) {
      await showError("Erro", "Preencha todos os campos");
      return;
    }

    setLoading(true);
    try {
      await osService.criarOS({
        clienteId: userProfile.uid,
        equipamento: formData.equipamento,
        problema: formData.problema,
        descricaoProblema: formData.descricaoProblema,
        retirarNoLocal: formData.retirarNoLocal,
        status: "Aguardando Análise",
      });

      // Fechar modal
      onClose();

      // Limpar formulário
      setFormData({
        equipamento: "",
        problema: "",
        descricaoProblema: "",
        retirarNoLocal: false,
      });

      // Mostrar sucesso
      await showSuccess("Sucesso", "Ordem de Serviço criada com sucesso!");

      // Atualizar lista
      onCreated && onCreated();
    } catch (error: any) {
      console.error("Erro ao criar OS:", error);
      // Translate or fallback the firebase error message
      const msg = translateFirebaseError(error);
      // DON'T close modal on error - keep it open so user can fix and try again
      await showError("Erro", msg || "Erro ao criar ordem");
    } finally {
      setLoading(false);
    }
  };

  const problemasOptions = useMemo(() => {
    if (!formData.equipamento) return [];
    return PROBLEMAS_MAP[formData.equipamento] || ["Outro"];
  }, [formData.equipamento]);

  const handleDialogClose = (_event: unknown, reason?: string) => {
    if (reason === "backdropClick" || reason === "escapeKeyDown") return;
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle sx={{ m: 0, p: 2 }}>
        Criar Ordem de Serviço
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 1 }}>
          <Card sx={{ p: 3, borderRadius: 2, boxShadow: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{ mb: 1, color: "text.secondary" }}
            >
              Informe os dados do equipamento e descreva o problema com o máximo
              de detalhes possível.
            </Typography>
            <Stack spacing={2}>
              <Input
                label="Equipamento"
                select
                SelectProps={{ native: true }}
                fullWidth
                value={formData.equipamento}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    equipamento: e.target.value,
                    problema: "",
                  })
                }
              >
                <option value=""></option>
                {EQUIPAMENTOS.map((eq) => (
                  <option key={eq} value={eq}>
                    {eq}
                  </option>
                ))}
              </Input>

              <Input
                label="Tipo de Problema"
                select
                SelectProps={{ native: true }}
                fullWidth
                value={formData.problema}
                onChange={(e) =>
                  setFormData({ ...formData, problema: e.target.value })
                }
              >
                <option value=""></option>
                {!formData.equipamento ? (
                  <option value="" disabled>
                    Selecione um equipamento primeiro
                  </option>
                ) : (
                  problemasOptions.map((prob) => (
                    <option key={prob} value={prob}>
                      {prob}
                    </option>
                  ))
                )}
              </Input>

              <Input
                label="Descrição Detalhada"
                multiline
                rows={4}
                fullWidth
                value={formData.descricaoProblema}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    descricaoProblema: e.target.value,
                  })
                }
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={formData.retirarNoLocal}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        retirarNoLocal: e.target.checked,
                      })
                    }
                    color="primary"
                  />
                }
                label="Retirar no local (o técnico irá retirar o equipamento)"
              />
            </Stack>
          </Card>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button variant="outlined" onClick={onClose} sx={{ mr: 1 }}>
          Cancelar
        </Button>
        <Button loading={loading} onClick={handleCreate}>
          Criar Ordem
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateOSModal;
