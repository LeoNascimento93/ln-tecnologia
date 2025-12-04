import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  Avatar,
  CircularProgress,
} from "@mui/material";
import { useAuth } from "../../contexts/AuthContext";
import { showError, showSuccess } from "../../components/shared/AlertService";
import { MaskedInput } from "../../components/shared/MaskedInput";
import { Input } from "../../components/shared";
import * as viaCepService from "../../services/viaCepService";
import * as styles from "./styles";

type TabType = "dados" | "senha";

export const Perfil: React.FC = () => {
  const { userProfile, updateUserProfile, updatePassword } = useAuth();

  const [activeTab, setActiveTab] = useState<TabType>("dados");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [cepLoading, setCepLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);

  // Formulário de dados
  const [formData, setFormData] = useState({
    nome: userProfile?.nome || "",
    telefone: userProfile?.telefone || "",
    endereco: userProfile?.endereco || "",
    cidade: userProfile?.cidade || "",
    estado: userProfile?.estado || "",
    cep: userProfile?.cep || "",
  });

  const onlyDigits = (s: string) => (s || "").replace(/\D/g, "");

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

  // Formulário de senha
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = async () => {
    // Validações básicas
    if (!formData.nome.trim()) {
      showError("Erro", "Nome é obrigatório");
      return;
    }

    if (!formData.telefone.trim()) {
      showError("Erro", "Telefone é obrigatório");
      return;
    }

    const cepDigits = onlyDigits(formData.cep);
    if (!cepDigits || cepDigits.length !== 8) {
      showError("Erro", "CEP inválido");
      return;
    }

    if (!formData.endereco.trim()) {
      showError("Erro", "Endereço é obrigatório (preencha o CEP corretamente)");
      return;
    }

    setIsSaving(true);
    try {
      const formattedPhone = formatPhoneDisplay(formData.telefone);
      const payload = {
        ...formData,
        telefone: formattedPhone,
        cep: cepDigits,
      };
      await updateUserProfile(payload);
      showSuccess("Sucesso", "Perfil atualizado com sucesso!");
      setIsEditing(false);
    } catch (error: any) {
      showError("Erro", error?.message || "Erro ao atualizar perfil");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!passwordForm.currentPassword.trim()) {
      showError("Erro", "Senha atual é obrigatória");
      return;
    }

    if (!passwordForm.newPassword.trim()) {
      showError("Erro", "Nova senha é obrigatória");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      showError("Erro", "A senha deve ter no mínimo 6 caracteres");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showError("Erro", "As senhas não conferem");
      return;
    }

    setIsSaving(true);
    try {
      await updatePassword(
        passwordForm.currentPassword,
        passwordForm.newPassword
      );
      showSuccess("Sucesso", "Senha atualizada com sucesso!");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      showError("Erro", error?.message || "Erro ao atualizar senha");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      nome: userProfile?.nome || "",
      telefone: userProfile?.telefone || "",
      endereco: userProfile?.endereco || "",
      cidade: userProfile?.cidade || "",
      estado: userProfile?.estado || "",
      cep: userProfile?.cep || "",
    });
    setIsEditing(false);
  };

  const isCepComplete = onlyDigits(formData.cep).length === 8;

  if (!userProfile) {
    return (
      <Container maxWidth="md" sx={styles.container}>
        Carregando...
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={styles.container}>
      <Box sx={styles.card}>
        {/* Header com Avatar e Info */}
        <Box sx={styles.header}>
          <Avatar sx={{ ...styles.avatar, backgroundColor: "primary.main" }}>
            {userProfile.nome.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={styles.headerInfo}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              {userProfile.nome}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 0.5 }}
            >
              {userProfile.email}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", display: "block", mt: 0.5 }}
            >
              Tipo:{" "}
              {userProfile.tipoUsuario === "cliente"
                ? "Cliente"
                : "Administrador"}
            </Typography>
          </Box>
        </Box>

        {/* Abas */}
        <Box sx={styles.tabButtons}>
          <Box
            component="button"
            onClick={() => setActiveTab("dados")}
            sx={
              activeTab === "dados" ? styles.tabButtonActive : styles.tabButton
            }
          >
            Dados Pessoais
          </Box>
          <Box
            component="button"
            onClick={() => setActiveTab("senha")}
            sx={
              activeTab === "senha" ? styles.tabButtonActive : styles.tabButton
            }
          >
            Alterar Senha
          </Box>
        </Box>

        {/* Aba: Dados Pessoais */}
        {activeTab === "dados" && (
          <>
            {isEditing ? (
              <Box sx={styles.section}>
                <Box sx={styles.formGridFull}>
                  <Input
                    label="Nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                  />
                </Box>

                <Box sx={styles.formGrid}>
                  <Input
                    label="E-mail"
                    type="email"
                    value={userProfile.email}
                    disabled
                  />
                  <MaskedInput
                    label="Telefone"
                    value={formData.telefone}
                    onChange={(raw) =>
                      setFormData({ ...formData, telefone: raw })
                    }
                    mask="phone"
                    placeholder="(11) 99999-9999"
                    fullWidth
                  />
                </Box>

                <Box sx={styles.formGrid}>
                  <MaskedInput
                    label="CEP"
                    value={formData.cep}
                    onChange={(raw) => handleCEPChange(raw)}
                    mask="cep"
                    placeholder="00000-000"
                    fullWidth
                    InputProps={{
                      endAdornment: cepLoading ? (
                        <CircularProgress size={16} />
                      ) : null,
                    }}
                  />
                  <Input
                    label="Endereço"
                    name="endereco"
                    value={formData.endereco}
                    onChange={handleInputChange}
                    disabled={!isCepComplete}
                  />
                </Box>

                <Box sx={styles.formGrid}>
                  <Input
                    label="Cidade"
                    name="cidade"
                    value={formData.cidade}
                    disabled
                  />
                  <Input
                    label="Estado"
                    name="estado"
                    value={formData.estado}
                    disabled
                  />
                </Box>

                <Box sx={styles.actionButtons}>
                  <Box
                    component="button"
                    onClick={handleCancel}
                    sx={styles.buttonSecondary}
                    disabled={isSaving}
                  >
                    Cancelar
                  </Box>
                  <Box
                    component="button"
                    onClick={handleSaveProfile}
                    sx={styles.buttonPrimary}
                    disabled={isSaving}
                  >
                    {isSaving ? (
                      <Box sx={styles.loadingSpinner}>
                        <CircularProgress size={16} /> Salvando...
                      </Box>
                    ) : (
                      "Salvar Alterações"
                    )}
                  </Box>
                </Box>
              </Box>
            ) : (
              <Box sx={styles.section}>
                {/* Visualização de Dados (layout consistente com edição) */}
                <Box sx={styles.formGridFull}>
                  <Input label="Nome" value={formData.nome} disabled />
                </Box>

                <Box sx={styles.formGrid}>
                  <Input label="E-mail" value={userProfile.email} disabled />
                  <Input
                    label="Telefone"
                    value={formatPhoneDisplay(formData.telefone)}
                    disabled
                  />
                </Box>

                <Box sx={styles.formGrid}>
                  <MaskedInput
                    label="CEP"
                    value={formData.cep}
                    mask="cep"
                    disabled
                    fullWidth
                  />
                  <Input label="Endereço" value={formData.endereco} disabled />
                </Box>

                <Box sx={styles.formGrid}>
                  <Input label="Cidade" value={formData.cidade} disabled />
                  <Input label="Estado" value={formData.estado} disabled />
                </Box>

                <Box sx={styles.actionButtons}>
                  <Box
                    component="button"
                    onClick={() => setIsEditing(true)}
                    sx={styles.buttonPrimary}
                  >
                    Editar Perfil
                  </Box>
                </Box>
              </Box>
            )}
          </>
        )}

        {/* Aba: Alterar Senha */}
        {activeTab === "senha" && (
          <Box sx={styles.section}>
            <Typography sx={{ ...styles.sectionTitle, mb: 3 }}>
              Alterar Senha
            </Typography>

            <Box sx={styles.inputBox}>
              <Typography sx={styles.label}>Senha Atual</Typography>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="input"
                  type={showCurrentPassword ? "text" : "password"}
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  sx={styles.inputField}
                  placeholder="Digite sua senha atual"
                />
                <Box
                  component="span"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  sx={{
                    ...styles.passwordToggle,
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                >
                  {showCurrentPassword ? "👁️" : "👁️‍🗨️"}
                </Box>
              </Box>
            </Box>

            <Box sx={styles.inputBox}>
              <Typography sx={styles.label}>Nova Senha</Typography>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="input"
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  sx={styles.inputField}
                  placeholder="Digite sua nova senha"
                />
                <Box
                  component="span"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  sx={{
                    ...styles.passwordToggle,
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                >
                  {showNewPassword ? "👁️" : "👁️‍🗨️"}
                </Box>
              </Box>
            </Box>

            <Box sx={styles.inputBox}>
              <Typography sx={styles.label}>Confirmar Senha</Typography>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="input"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  sx={styles.inputField}
                  placeholder="Confirme sua nova senha"
                />
                <Box
                  component="span"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  sx={{
                    ...styles.passwordToggle,
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                >
                  {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                </Box>
              </Box>
            </Box>

            <Box sx={styles.actionButtons}>
              <Box
                component="button"
                onClick={handleUpdatePassword}
                sx={styles.buttonPrimary}
                disabled={isSaving}
              >
                {isSaving ? (
                  <Box sx={styles.loadingSpinner}>
                    <CircularProgress size={16} /> Atualizando...
                  </Box>
                ) : (
                  "Atualizar Senha"
                )}
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Perfil;
