import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Stack,
  FormControlLabel,
  Switch,
} from "@mui/material";
import {
  Button,
  Input,
  Card,
  showSuccess,
  showError,
} from "../../components/shared";
import { useAuth } from "../../contexts/AuthContext";
import * as osService from "../../services/osService";
import { translateFirebaseError } from "../../utils/firebaseErrors";
import { ROUTES } from "../../routes";
import * as styles from "./styles";

const EQUIPAMENTOS = ["Computador", "Impressora", "Rede", "Software", "Outro"];
const PROBLEMAS = ["Não liga", "Lento", "Erro", "Travado", "Outro"];

export const CriarOS: React.FC = () => {
  const [formData, setFormData] = useState({
    equipamento: "",
    problema: "",
    descricaoProblema: "",
    retirarNoLocal: false,
  });
  const [loading, setLoading] = useState(false);
  const { userProfile } = useAuth();
  const navigate = useNavigate();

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
      await showSuccess("Sucesso", "Ordem de Serviço criada!");
      navigate(ROUTES.DASHBOARD_CLIENTE);
    } catch (error: any) {
      const msg = translateFirebaseError(error);
      await showError("Erro", msg || "Erro ao criar ordem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={styles.container}>
        <Typography variant="h4" sx={styles.title}>
          Criar Ordem de Serviço
        </Typography>

        <Card sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Input
              label="Equipamento"
              select
              SelectProps={{ native: true }}
              fullWidth
              value={formData.equipamento}
              onChange={(e) =>
                setFormData({ ...formData, equipamento: e.target.value })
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
              {PROBLEMAS.map((prob) => (
                <option key={prob} value={prob}>
                  {prob}
                </option>
              ))}
            </Input>

            <Input
              label="Descrição Detalhada"
              multiline
              rows={4}
              fullWidth
              value={formData.descricaoProblema}
              onChange={(e) =>
                setFormData({ ...formData, descricaoProblema: e.target.value })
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
              label="Retirar no local (técnico fará a retirada)"
            />

            <Button fullWidth loading={loading} onClick={handleCreate}>
              Criar Ordem
            </Button>
          </Stack>
        </Card>
      </Box>
    </Container>
  );
};

export default CriarOS;
