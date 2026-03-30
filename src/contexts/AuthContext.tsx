import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { loginUser, logoutUser, registerUser } from "../services/api";

interface User {
  objectId: string;
  email: string;
  name?: string;
  "user-token": string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("rpn_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("rpn_user");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginUser(email, password);
    const u: User = {
      objectId: data.objectId,
      email: data.email,
      name: data.name,
      "user-token": data["user-token"],
    };
    setUser(u);
    localStorage.setItem("rpn_user", JSON.stringify(u));
  };

  const register = async (email: string, password: string, name: string) => {
    await registerUser(email, password, name);
    await login(email, password);
  };

  const logout = async () => {
    if (user) {
      try {
        await logoutUser(user["user-token"]);
      } catch {
        /* ignore */
      }
    }
    setUser(null);
    localStorage.removeItem("rpn_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
