"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { User as FirebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getCurrentUserData } from "@/lib/auth";
import { User } from "@/types";

interface AuthContextValue {
  firebaseUser: FirebaseUser | null;
  user:         User | null;
  loading:      boolean;
  // Helper to get a fresh ID token for API calls
  getToken:     () => Promise<string | null>;
  // Refresh user data (call after wallet changes, etc.)
  refreshUser:  () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  firebaseUser: null,
  user:         null,
  loading:      true,
  getToken:     async () => null,
  refreshUser:  async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user,         setUser        ] = useState<User | null>(null);
  const [loading,      setLoading     ] = useState(true);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        const userData = await getCurrentUserData(fbUser);
        setUser(userData);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const getToken = async (): Promise<string | null> => {
    if (!firebaseUser) return null;
    return firebaseUser.getIdToken();
  };

  const refreshUser = async (): Promise<void> => {
    if (!firebaseUser) return;
    const userData = await getCurrentUserData(firebaseUser);
    setUser(userData);
  };

  return (
    <AuthContext.Provider
      value={{ firebaseUser, user, loading, getToken, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
