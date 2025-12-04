export function translateFirebaseError(err: any): string {
  const msg = err?.message || String(err);

  if (msg.includes("Missing or insufficient permissions")) {
    return "Permissão negada: verifique as regras de segurança do Firestore.";
  }

  if (msg.includes("not found") || msg.includes("No document to update")) {
    return "Registro não encontrado.";
  }

  if (msg.includes("timeout")) return "Tempo esgotado. Tente novamente.";

  // Fallback: return original message (can be in English)
  return msg;
}
