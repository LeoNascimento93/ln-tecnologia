import {
  doc,
  getDoc,
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export interface UserProfileRaw {
  uid: string;
  email?: string;
  nome?: string;
  telefone?: string;
  endereco?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  tipoUsuario?: string;
  dataCriacao?: string;
}

export const getUserById = async (uid: string) => {
  try {
    const docRef = doc(db, "users", uid);
    const snap = await getDoc(docRef);
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as any) } as any;
  } catch (error) {
    throw error;
  }
};

export const obterClientes = async (): Promise<UserProfileRaw[]> => {
  try {
    const q = query(
      collection(db, "users"),
      where("tipoUsuario", "==", "cliente")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ uid: d.id, ...(d.data() as any) }));
  } catch (error) {
    throw error;
  }
};

export const deleteUser = async (uid: string) => {
  try {
    await deleteDoc(doc(db, "users", uid));
  } catch (error) {
    throw error;
  }
};

export default { getUserById, obterClientes, deleteUser };
