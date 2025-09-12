import { createContext, useContext, useState, useEffect } from "react";

interface User {
  email: string;
  rol: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  login: (user: User, access: string, refresh: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    // Recuperar del localStorage
    const savedUser = localStorage.getItem("user");
    const savedAccess = localStorage.getItem("access");

    if (savedUser && savedAccess) {
      setUser(JSON.parse(savedUser));
      setAccessToken(savedAccess);
    }
  }, []);

  const login = (user: User, access: string, refresh: string) => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
    setUser(user);
    setAccessToken(access);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setAccessToken(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext)!;
}
