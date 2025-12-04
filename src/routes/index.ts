/**
 * Centralized Routes Configuration
 * All route definitions in one place for easy maintenance
 */

export const ROUTES = {
  // Public routes
  HOME: "/",
  LANDING: "/landing",
  LOGIN: "/login",
  CADASTRO: "/cadastro",
  RECUPERAR_SENHA: "/recuperar-senha",

  // Client routes
  DASHBOARD_CLIENTE: "/dashboard-cliente",
  CRIAR_OS: "/criar-os",
  VISUALIZAR_OS: "/visualizar-os/:osId",
  CONTATO: "/contato",
  PERFIL: "/perfil",

  // Admin routes
  DASHBOARD_ADMIN: "/dashboard-admin",
};

export const PUBLIC_ROUTES = [
  ROUTES.HOME,
  ROUTES.LOGIN,
  ROUTES.LANDING,
  ROUTES.CADASTRO,
  ROUTES.RECUPERAR_SENHA,
  ROUTES.CONTATO,
];

export const ADMIN_ROUTES = [ROUTES.DASHBOARD_ADMIN];

export const CLIENT_ROUTES = [
  ROUTES.DASHBOARD_CLIENTE,
  ROUTES.CRIAR_OS,
  ROUTES.VISUALIZAR_OS,
  ROUTES.CONTATO,
  ROUTES.PERFIL,
];

export const getRouteName = (path: string): string => {
  const routeNames: { [key: string]: string } = {
    [ROUTES.HOME]: "Home",
    [ROUTES.LANDING]: "Cadastro",
    [ROUTES.LOGIN]: "Login",
    [ROUTES.CADASTRO]: "Cadastro",
    [ROUTES.RECUPERAR_SENHA]: "Recuperar Senha",
    [ROUTES.DASHBOARD_CLIENTE]: "Dashboard",
    [ROUTES.CRIAR_OS]: "Criar Ordem de Serviço",
    [ROUTES.CONTATO]: "Contato",
    [ROUTES.PERFIL]: "Perfil",
    [ROUTES.DASHBOARD_ADMIN]: "Painel Administrativo",
    [ROUTES.VISUALIZAR_OS]: "Visualizar Ordem",
  };

  return routeNames[path] || "Página";
};
