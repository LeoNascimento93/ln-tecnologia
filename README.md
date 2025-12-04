# Sistema de Gestão de Ordens de Serviço - LN Informática

[![React](https://img.shields.io/badge/React-18.3-blue)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-7.2-green)](https://vitejs.dev)
[![Firebase](https://img.shields.io/badge/Firebase-Free-orange)](https://firebase.google.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Sistema completo de gestão de ordens de serviço desenvolvido em **React** com **Firebase gratuito**. Inclui tema claro/escuro integrado desde o início, autenticação segura e interface responsiva.

---

## ✨ Funcionalidades Principais

### 🎨 Interface Moderna

- ✅ **Tema Claro/Escuro**: Toggle no header, preferência salva em localStorage
- ✅ **Responsivo**: Mobile, tablet e desktop
- ✅ **UI Limpa**: Design minimalista e intuitivo

### 👤 Gestão de Clientes

- ✅ Cadastro com validação automática de CEP (ViaCEP)
- ✅ Autenticação segura via Firebase Auth
- ✅ Dashboard com todas as suas ordens
- ✅ Visualização detalhada de cada ordem

### 🔧 Ordens de Serviço

- ✅ Criar nova OS com tipo de equipamento e problema
- ✅ Acompanhamento em tempo real do status
- ✅ Sistema de orçamento com validade de 3 dias
- ✅ Aprovação ou recusa de orçamentos

### 👨‍💼 Painel Administrativo

- ✅ Visualizar todas as ordens do sistema
- ✅ Gerenciar status das ordens
- ✅ Enviar orçamentos com descrição
- ✅ Registrar etapas de execução
- ✅ Finalizar ordens de serviço

### 🔐 Segurança

- ✅ Autenticação baseada em usuário/senha
- ✅ Controle de acesso por tipo de usuário (cliente/admin)
- ✅ Regras de segurança no Firestore
- ✅ Proteção de rotas privadas

---

## 🚀 Início Rápido

### Pré-requisitos

- Node.js 16+
- npm ou yarn
- Conta Google (para Firebase)

### 1. Configure o Firebase

📖 **Siga o guia completo**: [`FIREBASE_SETUP_PT.md`](FIREBASE_SETUP_PT.md)

Resumidamente:

1. Crie projeto em https://console.firebase.google.com/
2. Ative Autenticação por Email/Senha
3. Crie Firestore Database (São Paulo)
4. Configure regras de segurança
5. Copie credenciais para `.env`

### 2. Inicie a Aplicação

```bash
npm run dev
```

Abra: **http://localhost:5173/**

---

## 📂 Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   └── Header.tsx        # Header com tema e navegação
├── contexts/            # Context API
│   ├── AuthContext.tsx  # Autenticação Firebase
│   └── ThemeContext.tsx # Tema claro/escuro
├── pages/               # Páginas da aplicação
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── DashboardCliente.tsx
│   ├── CriarOS.tsx
│   ├── DashboardAdmin.tsx
│   └── VisualizarOS.tsx
├── services/            # Serviços e integrações
│   ├── firebase.ts
│   ├── osService.ts
│   └── viaCepService.ts
├── styles/              # CSS com variáveis de tema
│   └── index.css        # Estilos globais
├── App.tsx              # Router principal
└── main.tsx             # Entrada da aplicação
```

---

## 🎨 Tema Claro/Escuro

O sistema inclui um tema claro/escuro completo:

- 🌙 Botão de alternância no header (não é responsável por nada externo)
- 💾 Preferência salva em localStorage
- ⚡ Transições suaves entre temas
- 🎨 CSS variables para fácil customização

**Como usar:**

1. Clique no botão 🌙/☀️ no header
2. A preferência é salva automaticamente
3. A interface muda de acordo

---

## 🔥 Firebase Gratuito (Plano Spark)

Este projeto usa **100% do plano gratuito** do Firebase:

| Serviço               | Limite Gratuito | Suficiente? |
| --------------------- | --------------- | ----------- |
| **Autenticação**      | Ilimitada       | ✅          |
| **Firestore Leitura** | 50.000/dia      | ✅          |
| **Firestore Escrita** | 20.000/dia      | ✅          |
| **Storage**           | 1 GB            | ✅          |

**💡 Ideal para**: Protótipos, MVPs, teste e desenvolvimento

---

## 🔄 Fluxo de Uso

### Cliente

1. Acessa landing page
2. Cadastra-se com CEP (ViaCEP preenche endereço automaticamente)
3. Faz login
4. Visualiza suas ordens no dashboard
5. Cria nova OS
6. Acompanha status em tempo real
7. Aprova ou recusa orçamento

### Admin

1. Faz login
2. Acessa painel administrativo
3. Visualiza todas as ordens
4. Envia orçamento (com validade de 3 dias)
5. Registra etapas de execução
6. Finaliza ordem de serviço

---

## 🛠️ Desenvolvimento

### Comandos Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

---

## 🚀 Deploy

### Firebase Hosting (Recomendado)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Vercel (Alternativa)

```bash
npm install -g vercel
npm run build
vercel
```

---

## 🔐 Segurança

### Firestore Rules

```javascript
// Cada usuário vê apenas seus dados
// Admin tem acesso a tudo
// Regras configuradas no Firebase Console
```

### Autenticação

- Email/Senha seguro
- Senhas hasheadas no Firebase
- Tokens JWT gerenciados automaticamente

---

## 🐛 Troubleshooting

### Erro: "VITE_FIREBASE_API_KEY is not defined"

→ Verifique se `.env` foi preenchido corretamente

### Erro: "Permission denied" no Firestore

→ Revise as regras de segurança (passo 4 do setup)

### Tema não muda

→ Limpe cache do navegador e localStorage

---

## 📊 Estatísticas

- **React Components**: 6 páginas + 1 componente reutilizável
- **Arquivos TypeScript**: ~1.500 linhas
- **Estilos CSS**: ~800 linhas com variáveis de tema
- **Build Otimizado**: ~200 KB gzipado

---

## 🤝 Contribuindo

Este é um projeto de demonstração. Sinta-se à vontade para usá-lo como base para seus próprios projetos!

---

## 📚 Tecnologias Utilizadas

- **Frontend**: React 18.3 + TypeScript
- **Build Tool**: Vite 7.2
- **Backend**: Firebase (Auth + Firestore)
- **Estilo**: CSS Puro com variáveis + MUI
- **API Externa**: ViaCEP (Validação de CEP)

---

## 📞 Suporte

Para dúvidas:

- 📖 [Documentação React](https://react.dev)
- 🔥 [Documentação Firebase](https://firebase.google.com/docs)
- 🏠 [ViaCEP API](https://viacep.com.br)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

---

**⭐ Se gostou do projeto, deixe uma estrela!**

Desenvolvido para LN Informática - Sistema de Gestão de Ordens de Serviço
