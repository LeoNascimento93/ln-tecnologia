/**
 * Global Types & Interfaces
 * Centralized type definitions for the entire application
 */

export interface UserProfile {
  uid: string;
  email: string;
  nome: string;
  telefone: string;
  endereco: string;
  cidade: string;
  estado: string;
  cep: string;
  tipoUsuario: "cliente" | "admin";
  dataCriacao: string;
}

export interface Orcamento {
  valor: number;
  descricao: string;
  dataCriacao: string;
  validade: string;
}

export interface Observacao {
  autorId: string;
  autorTipo: "cliente" | "admin";
  texto: string;
  data: string | any; // ISO string or Firestore Timestamp
}

export interface Etapa {
  id: string;
  status: string; // "Aguardando Análise", "Orçamento Enviado", etc.
  descricao: string;
  observacao?: string; // opcional: observação anexada a esta etapa
  dataRealizacao: string;
  realizadoPor?: string; // quem realizou (admin ou cliente)
}

export type OSStatus =
  | "Aguardando Análise"
  | "Orçamento Enviado"
  | "Orçamento Aprovado"
  | "Em Execução"
  | "Finalizada"
  | "Cancelada";

export interface OS {
  id?: string;
  clienteId: string;
  equipamento: string;
  problema: string;
  descricaoProblema: string;
  status: OSStatus;
  orcamento?: Orcamento;
  observacoes?: Observacao[];
  ultimaLeituraByUser?: Record<string, string | any>;
  retirarNoLocal?: boolean;
  etapas: Etapa[];
  dataCriacao: string;
  dataFinalizacao?: string;
}

export interface ViaCEPResponse {
  logradouro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

export interface AuthContextType {
  user: any | null; // Firebase User type
  userProfile: UserProfile | null;
  loading: boolean;
  signup: (
    email: string,
    senha: string,
    userProfile: Omit<UserProfile, "uid" | "email" | "dataCriacao">
  ) => Promise<void>;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

export interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export interface AlertConfig {
  title?: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
}

export interface FormErrors {
  [key: string]: string;
}
