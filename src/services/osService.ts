import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  getDoc,
  deleteDoc,
  serverTimestamp,
  arrayUnion,
} from "firebase/firestore";
import { db } from "./firebase";

export interface Orcamento {
  valor: number;
  descricao: string;
  dataCriacao: string;
  validade: string;
}

export interface Etapa {
  id: string;
  status: string; // "Aguardando Análise", "Orçamento Enviado", etc.
  descricao: string;
  observacao?: string; // opcional: observação anexada a esta etapa
  dataRealizacao: string;
  realizadoPor?: string; // quem realizou (admin ou cliente)
}

export interface Observacao {
  autorId: string;
  autorTipo: "cliente" | "admin";
  texto: string;
  data: any; // Firestore Timestamp
}

export interface OS {
  id?: string;
  clienteId: string;
  equipamento: string;
  problema: string;
  descricaoProblema: string;
  status:
    | "Aguardando Análise"
    | "Orçamento Enviado"
    | "Orçamento Aprovado"
    | "Em Execução"
    | "Finalizada"
    | "Cancelada";
  orcamento?: Orcamento;
  observacoes?: Observacao[];
  ultimaLeituraByUser?: Record<string, any>;
  retirarNoLocal?: boolean;
  etapas: Etapa[];
  dataCriacao: string;
  dataFinalizacao?: string;
}

export const criarOS = async (
  osData: Omit<OS, "id" | "dataCriacao" | "etapas">
) => {
  try {
    // Criar etapa inicial "Aguardando Análise"
    const etapaInicial = criarEtapaAoMudarStatus(
      "Aguardando Análise",
      undefined,
      osData.clienteId
    );

    const docRef = await addDoc(collection(db, "os"), {
      ...osData,
      etapas: [etapaInicial],
      observacoes: [],
      ultimaLeituraByUser: {},
      retirarNoLocal: (osData as any).retirarNoLocal ?? false,
      dataCriacao: serverTimestamp(),
    });

    return docRef.id;
  } catch (error) {
    console.error("Erro em criarOS:", error);
    throw error;
  }
};

export const obterOSDoCliente = async (clienteId: string) => {
  try {
    const q = query(collection(db, "os"), where("clienteId", "==", clienteId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as (OS & { id: string })[];
  } catch (error) {
    throw error;
  }
};

export const obterTodasAsOS = async () => {
  try {
    const q = query(collection(db, "os"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as (OS & { id: string })[];
  } catch (error) {
    throw error;
  }
};

export const obterOSPorId = async (osId: string) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as OS & { id: string };
    }
    return null;
  } catch (error) {
    throw error;
  }
};

export const atualizarStatusOS = async (
  osId: string,
  novoStatus: OS["status"]
) => {
  try {
    const docRef = doc(db, "os", osId);
    await updateDoc(docRef, { status: novoStatus });
  } catch (error) {
    throw error;
  }
};

export const adicionarOrcamento = async (
  osId: string,
  orcamento: Orcamento,
  observacao?: string,
  autorId?: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("OS not found");

    // Criar etapa para "Orçamento Enviado"
    const novaEtapa = criarEtapaAoMudarStatus(
      "Orçamento Enviado",
      observacao,
      autorId
    );
    const etapas = (docSnap.data().etapas || []) as Etapa[];
    etapas.push(novaEtapa);

    await updateDoc(docRef, {
      orcamento,
      status: "Orçamento Enviado",
      etapas,
    });
  } catch (error) {
    throw error;
  }
};

// Helper: criar uma etapa automaticamente quando status muda
// Inclui a observação (se houver) na etapa
export const criarEtapaAoMudarStatus = (
  novoStatus: string,
  observacao?: string,
  realizadoPor?: string
): Etapa => {
  const etapa: any = {
    id: Date.now().toString(),
    status: novoStatus,
    descricao: `Status alterado para: ${novoStatus}`,
    dataRealizacao: new Date().toISOString(),
  };

  // Apenas incluir observacao se for definida
  if (observacao) {
    etapa.observacao = observacao;
  }

  // Apenas incluir realizadoPor se for definido
  if (realizadoPor) {
    etapa.realizadoPor = realizadoPor;
  }

  return etapa;
};

export const adicionarEtapa = async (osId: string, etapa: Etapa) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const etapas = (docSnap.data().etapas || []) as Etapa[];
      etapas.push(etapa);
      await updateDoc(docRef, { etapas });
    }
  } catch (error) {
    throw error;
  }
};

export const adicionarObservacao = async (
  osId: string,
  autorId: string,
  autorTipo: "cliente" | "admin",
  texto: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    await updateDoc(docRef, {
      // serverTimestamp() inside arrayUnion can cause client-side errors
      // (not all SDK versions allow nested serverTimestamp inside array transforms).
      // Use client-generated ISO timestamp to keep the operation safe and predictable.
      observacoes: arrayUnion({
        autorId,
        autorTipo,
        texto,
        data: new Date().toISOString(),
      }),
    });
  } catch (error) {
    throw error;
  }
};

export const marcarComoLido = async (osId: string, userId: string) => {
  try {
    const docRef = doc(db, "os", osId);
    // update nested map field ultimaLeituraByUser.<userId>
    await updateDoc(docRef, {
      [`ultimaLeituraByUser.${userId}`]: serverTimestamp(),
    });
  } catch (error) {
    throw error;
  }
};

export const aprovarOrcamento = async (
  osId: string,
  observacao?: string,
  autorId?: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("OS not found");

    const novaEtapa = criarEtapaAoMudarStatus(
      "Orçamento Aprovado",
      observacao,
      autorId
    );
    const etapas = (docSnap.data().etapas || []) as Etapa[];
    etapas.push(novaEtapa);

    // Manter o orçamento existente sem expiração quando aprovado
    const orcamentoAtual = docSnap.data().orcamento;

    await updateDoc(docRef, {
      status: "Orçamento Aprovado",
      orcamento: orcamentoAtual
        ? {
            ...orcamentoAtual,
            validade: null, // Remove a data de validade após aprovação
          }
        : undefined,
      etapas,
    });
  } catch (error) {
    throw error;
  }
};

export const solicitarAlteracao = async (
  osId: string,
  observacao?: string,
  autorId?: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("OS not found");

    const novaEtapa = criarEtapaAoMudarStatus(
      "Solicitar Alteração",
      observacao,
      autorId
    );
    const etapas = (docSnap.data().etapas || []) as Etapa[];
    etapas.push(novaEtapa);

    await updateDoc(docRef, {
      status: "Aguardando Análise",
      etapas,
    });
  } catch (error) {
    throw error;
  }
};

export const iniciarExecucao = async (
  osId: string,
  observacao?: string,
  autorId?: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("OS not found");

    const novaEtapa = criarEtapaAoMudarStatus(
      "Em Execução",
      observacao,
      autorId
    );
    const etapas = (docSnap.data().etapas || []) as Etapa[];
    etapas.push(novaEtapa);

    await updateDoc(docRef, {
      status: "Em Execução",
      etapas,
    });
  } catch (error) {
    throw error;
  }
};

export const finalizarOSComEtapa = async (
  osId: string,
  observacao?: string,
  autorId?: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("OS not found");

    const novaEtapa = criarEtapaAoMudarStatus(
      "Finalizada",
      observacao,
      autorId
    );
    const etapas = (docSnap.data().etapas || []) as Etapa[];
    etapas.push(novaEtapa);

    await updateDoc(docRef, {
      status: "Finalizada",
      dataFinalizacao: new Date().toISOString(),
      etapas,
    });
  } catch (error) {
    throw error;
  }
};

export const cancelarOSComEtapa = async (
  osId: string,
  observacao?: string,
  autorId?: string
) => {
  try {
    const docRef = doc(db, "os", osId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) throw new Error("OS not found");

    const novaEtapa = criarEtapaAoMudarStatus("Cancelada", observacao, autorId);
    const etapas = (docSnap.data().etapas || []) as Etapa[];
    etapas.push(novaEtapa);

    await updateDoc(docRef, {
      status: "Cancelada",
      etapas,
    });
  } catch (error) {
    throw error;
  }
};

export const atualizarOS = async (osId: string, updates: Partial<any>) => {
  try {
    const docRef = doc(db, "os", osId);
    await updateDoc(docRef, updates);
  } catch (error) {
    throw error;
  }
};

export const deletarOS = async (osId: string) => {
  try {
    const docRef = doc(db, "os", osId);
    await deleteDoc(docRef);
  } catch (error) {
    throw error;
  }
};
