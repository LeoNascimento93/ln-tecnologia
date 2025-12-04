import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Stack,
  CircularProgress,
} from "@mui/material";
import {
  Button,
  Input,
  showSuccess,
  showError,
  MaskedInput,
} from "../../components/shared";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../../routes";
import * as viaCepService from "../../services/viaCepService";
import * as styles from "./styles";

export const LandingPage: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    cep: "",
    endereco: "",
    cidade: "",
    estado: "",
    senha: "",
    confirmarSenha: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [cepLoading, setCepLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signup } = useAuth();

  const onlyDigits = (s: string) => (s || "").replace(/\D/g, "");

  const isEmailValid = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const formatCEPDisplay = (digits: string) => {
    if (!digits) return "";
    const d = onlyDigits(digits);
    return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5, 8)}` : d;
  };

  const formatPhoneDisplay = (digits: string) => {
    const d = onlyDigits(digits);
    if (!d) return "";
    if (d.length <= 2) return `(${d}`;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10)
      return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7, 11)}`;
  };

  const handleCEPChange = async (raw: string) => {
    const digits = onlyDigits(raw);
    setFormData((prev) => ({ ...prev, cep: digits }));
    setErrors((e) => ({ ...e, cep: "" }));

    if (digits.length === 8) {
      setCepLoading(true);
      try {
        const data = await viaCepService.buscarEnderecoPorCEP(digits);
        setFormData((prev) => ({
          ...prev,
          endereco: data.logradouro || "",
          cidade: data.localidade || "",
          estado: data.uf || "",
        }));
      } catch (err: any) {
        setFormData((prev) => ({
          ...prev,
          endereco: "",
          cidade: "",
          estado: "",
        }));
        showError("Erro", "CEP não encontrado");
      } finally {
        setCepLoading(false);
      }
    }
  };

  const handleSignup = async () => {
    // validate
    const newErrors: { [key: string]: string } = {};
    if (!formData.nome.trim()) newErrors.nome = "Nome é obrigatório";
    if (!formData.email.trim()) newErrors.email = "Email é obrigatório";
    if (!isEmailValid(formData.email)) newErrors.email = "Email inválido";
    if (onlyDigits(formData.cep).length !== 8) newErrors.cep = "CEP inválido";
    if (onlyDigits(formData.telefone).length < 10)
      newErrors.telefone = "Telefone inválido";
    if (!formData.senha || formData.senha.length < 6)
      newErrors.senha = "Senha deve ter ao menos 6 caracteres";
    if (formData.senha !== formData.confirmarSenha)
      newErrors.confirmarSenha = "Senhas não conferem";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const password = formData.senha;
      // send formatted telefone and cep
      const formattedPhone = formatPhoneDisplay(formData.telefone);
      await signup(formData.email, password, {
        nome: formData.nome,
        telefone: formattedPhone,
        endereco: formData.endereco,
        cidade: formData.cidade,
        estado: formData.estado,
        cep: formData.cep,
        tipoUsuario: "cliente",
      });
      await showSuccess("Sucesso", "Cadastrado com sucesso.");
      navigate(ROUTES.LOGIN);
    } catch (error: any) {
      showError("Erro", error.message);
    } finally {
      setLoading(false);
    }
  };

  const isCepComplete = onlyDigits(formData.cep).length === 8;
  const isPhoneValid = onlyDigits(formData.telefone).length >= 10;
  const isEmailOk = isEmailValid(formData.email);
  const isNomeOk = formData.nome.trim().length > 0;
  const isEnderecoOk = !isCepComplete
    ? false
    : formData.endereco.trim().length > 0;
  const isSenhaOk = formData.senha.length >= 6;
  const isSenhaMatch = formData.senha === formData.confirmarSenha;

  const isFormValid =
    isNomeOk &&
    isEmailOk &&
    isPhoneValid &&
    isCepComplete &&
    isEnderecoOk &&
    isSenhaOk &&
    isSenhaMatch;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography
        variant="h3"
        sx={{ ...styles.title, textAlign: "center", mb: 1 }}
      >
        Bem-vindo a LN Tecnologia
      </Typography>
      <Typography
        variant="body1"
        sx={{ textAlign: "center", mb: 4, color: "text.secondary" }}
      >
        Plataforma de Gerenciamento de Ordens de Serviço
      </Typography>

      <Box sx={styles.content}>
        {/* Seção de Informações */}
        <Box sx={styles.infoSection}>
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", mb: 3, color: "text.primary" }}
          >
            Controle Total das Suas Ordens de Serviço
          </Typography>

          <Stack spacing={2.5}>
            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}
              >
                📋 Acompanhe em Tempo Real
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.6 }}
              >
                Acompanhe todas as suas ordens de serviço em um único lugar.
                Veja o status de cada serviço e receba atualizações instantâneas
                do progresso.
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}
              >
                📊 Histórico Completo
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.6 }}
              >
                Acesso a todo o histórico de suas ordens de serviço. Consulte
                detalhes, orçamentos e etapas executadas de qualquer serviço
                anterior.
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}
              >
                💼 Gerenciamento Simplificado
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.6 }}
              >
                Interface intuitiva e fácil de usar. Solicite um serviço,
                acompanhe o andamento e visualize os orçamentos sem
                complicações.
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}
              >
                🔒 Seus Dados Seguros
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.6 }}
              >
                Segurança de ponta com proteção de dados moderna. Suas
                informações pessoais e histórico de serviços são mantidos com
                máxima confidencialidade.
              </Typography>
            </Box>

            <Box sx={styles.demoInfo}>
              <Typography variant="body2">
                <strong>💡 Comece Agora:</strong> Cadastre-se e acesse sua conta
                para gerenciar suas ordens de serviço.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Seção de Cadastro */}
        <Box sx={styles.formSection}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold" }}>
            Cadastro de Cliente
          </Typography>

          <Stack spacing={2}>
            <Input
              label="Nome Completo"
              value={formData.nome}
              onChange={(e) =>
                setFormData({ ...formData, nome: e.target.value })
              }
              fullWidth
            />

            <Box
              sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}
            >
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                error={errors.email}
                fullWidth
              />
              <MaskedInput
                label="Telefone"
                value={formData.telefone}
                onChange={(raw) => setFormData({ ...formData, telefone: raw })}
                mask="phone"
                error={errors.telefone}
                placeholder="(99) 99999-9999"
                fullWidth
              />
            </Box>

            <Box
              sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}
            >
              <Input
                label="Senha"
                type="password"
                value={formData.senha}
                onChange={(e) =>
                  setFormData({ ...formData, senha: e.target.value })
                }
                error={
                  formData.senha && formData.senha.length < 6
                    ? "Senha muito curta"
                    : undefined
                }
                placeholder="Mínimo 6 caracteres"
                fullWidth
              />

              <Input
                label="Confirmar Senha"
                type="password"
                value={formData.confirmarSenha}
                onChange={(e) =>
                  setFormData({ ...formData, confirmarSenha: e.target.value })
                }
                error={
                  formData.confirmarSenha &&
                  formData.senha !== formData.confirmarSenha
                    ? "Senhas não conferem"
                    : undefined
                }
                fullWidth
              />
            </Box>

            <MaskedInput
              label="CEP"
              value={formData.cep}
              onChange={(raw) => handleCEPChange(raw)}
              mask="cep"
              fullWidth
              placeholder="00000-000"
              error={errors.cep}
              InputProps={{
                endAdornment: cepLoading ? (
                  <CircularProgress size={16} />
                ) : null,
              }}
            />

            <Input
              label="Endereço"
              value={formData.endereco}
              onChange={(e) =>
                setFormData({ ...formData, endereco: e.target.value })
              }
              fullWidth
              disabled={!isCepComplete}
            />

            <Box
              sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}
            >
              <Input
                label="Cidade"
                value={formData.cidade}
                onChange={(e) =>
                  setFormData({ ...formData, cidade: e.target.value })
                }
                fullWidth
                disabled
              />
              <Input
                label="Estado"
                value={formData.estado}
                onChange={(e) =>
                  setFormData({ ...formData, estado: e.target.value })
                }
                fullWidth
                disabled
              />
            </Box>

            <Button
              variant="contained"
              fullWidth
              loading={loading}
              disabled={!isFormValid || loading}
              onClick={handleSignup}
              sx={{ mt: 2 }}
            >
              Cadastrar
            </Button>

            <Typography
              variant="body2"
              sx={{ textAlign: "center", color: "text.secondary" }}
            >
              Já possui conta?{" "}
              <Box
                component="a"
                href={ROUTES.LOGIN}
                sx={{
                  color: "primary.main",
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Fazer login
              </Box>
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};
