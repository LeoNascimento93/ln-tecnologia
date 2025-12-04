import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  type User,
} from "firebase/auth";
import { auth, db } from "../services/firebase";
import { setDoc, doc, getDoc, getDocFromCache } from "firebase/firestore";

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

interface AuthContextType {
  user: User | null;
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
  updateUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
  updatePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const fetchingProfileRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);

        // Evita leituras concorrentes do mesmo perfil
        if (fetchingProfileRef.current) {
          setLoading(false);
          return;
        }

        fetchingProfileRef.current = true;
        const docRef = doc(db, "users", firebaseUser.uid);
        try {
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserProfile(docSnap.data() as UserProfile);
          } else {
            setUserProfile(null);
          }
        } catch (err: any) {
          const code = err?.code || err?.message || String(err);
          // Tentar ler do cache se estiver offline
          if (
            String(code).toLowerCase().includes("offline") ||
            String(code).toLowerCase().includes("unavailable")
          ) {
            try {
              const cached = await getDocFromCache(docRef);
              if (cached.exists()) setUserProfile(cached.data() as UserProfile);
            } catch (cacheErr) {
              // eslint-disable-next-line no-console
              console.warn("Não foi possível ler perfil do cache:", cacheErr);
              setUserProfile(null);
            }
          } else {
            // eslint-disable-next-line no-console
            console.error(err);
            setUserProfile(null);
          }
        } finally {
          fetchingProfileRef.current = false;
        }
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signup = async (
    email: string,
    senha: string,
    userProfile: Omit<UserProfile, "uid" | "email" | "dataCriacao">
  ) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );
      const uid = userCredential.user.uid;

      const profileData: UserProfile = {
        uid,
        email,
        ...userProfile,
        dataCriacao: new Date().toISOString(),
      };

      await setDoc(doc(db, "users", uid), profileData);
      setUserProfile(profileData);
    } catch (error) {
      throw error;
    }
  };

  const login = async (email: string, senha: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        senha
      );
      // Não buscar perfil aqui para evitar duplicação: onAuthStateChanged
      // tratará de carregar o perfil. Ajusta estado do usuário para resposta imediata.
      setUser(userCredential.user);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setUserProfile(null);
    } catch (error) {
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw error;
    }
  };

  const updateUserProfileFn = async (updates: Partial<UserProfile>) => {
    if (!user) {
      throw new Error("Usuário não autenticado");
    }
    try {
      const docRef = doc(db, "users", user.uid);
      await setDoc(docRef, updates, { merge: true });
      // Atualizar estado local
      setUserProfile((prev) => (prev ? { ...prev, ...updates } : null));
    } catch (error) {
      throw error;
    }
  };

  const updatePasswordFn = async (
    currentPassword: string,
    newPassword: string
  ) => {
    if (!user) {
      throw new Error("Usuário não autenticado");
    }
    try {
      // Reauthenticate user before updating password
      const credential = EmailAuthProvider.credential(
        user.email!,
        currentPassword
      );
      await reauthenticateWithCredential(user, credential);

      // Update password
      await updatePassword(user, newPassword);
    } catch (error: any) {
      if (error?.code === "auth/wrong-password") {
        throw new Error("Senha atual incorreta");
      }
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        signup,
        login,
        logout,
        resetPassword,
        updateUserProfile: updateUserProfileFn,
        updatePassword: updatePasswordFn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
};
