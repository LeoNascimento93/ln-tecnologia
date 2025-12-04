/**
 * Date Formatter Utility
 * Formata datas e horários para São Paulo (Brasil, UTC-3)
 */

/**
 * Converte qualquer tipo de data para objeto Date válido
 * Suporta: string ISO, Firestore Timestamp, Date object
 */
export const converterParaData = (data: any): Date | null => {
  try {
    // Se é objeto Firestore Timestamp (tem método toDate)
    if (data && typeof data === "object" && typeof data.toDate === "function") {
      return data.toDate();
    }

    // Se é string ou número
    if (typeof data === "string" || typeof data === "number") {
      const date = new Date(data);
      if (!isNaN(date.getTime())) {
        return date;
      }
    }

    // Se já é Date
    if (data instanceof Date && !isNaN(data.getTime())) {
      return data;
    }
  } catch {
    // Silenciosamente falha
  }

  return null;
};

/**
 * Formata data e hora para São Paulo (Brasil)
 * Exemplo: "26 de nov. de 2025 às 14:30:45"
 */
export const formatarDataHoraSaoPaulo = (data: any): string => {
  const dateObj = converterParaData(data);

  if (!dateObj) {
    return "Data inválida";
  }

  try {
    return dateObj.toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
      month: "long",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "Data inválida";
  }
};

/**
 * Formata apenas a data (sem hora) para São Paulo (Brasil)
 * Exemplo: "26/11/2025"
 */
export const formatarDataSaoPaulo = (data: any): string => {
  const dateObj = converterParaData(data);

  if (!dateObj) {
    return "Data inválida";
  }

  try {
    return dateObj.toLocaleDateString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  } catch {
    return "Data inválida";
  }
};

/**
 * Formata apenas a hora para São Paulo (Brasil)
 * Exemplo: "14:30:45"
 */
export const formatarHoraSaoPaulo = (data: any): string => {
  const dateObj = converterParaData(data);

  if (!dateObj) {
    return "Hora inválida";
  }

  try {
    return dateObj.toLocaleTimeString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "Hora inválida";
  }
};

/**
 * Formata data e hora de forma resumida
 * Exemplo: "26 nov 14:30"
 */
export const formatarDataHoraResumidaSaoPaulo = (data: any): string => {
  const dateObj = converterParaData(data);

  if (!dateObj) {
    return "Data inválida";
  }

  try {
    return dateObj.toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "Data inválida";
  }
};
