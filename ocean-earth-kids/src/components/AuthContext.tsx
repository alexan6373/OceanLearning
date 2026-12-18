import { createContext, useContext, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";

interface AuthUserData {
  user: User;
  session: Session | null;
}

interface AuthContextType {
  isLoggedIn: boolean | null;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean | null>>;
  userData: AuthUserData | null;
  setUserData: React.Dispatch<React.SetStateAction<AuthUserData | null>>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [userData, setUserData] = useState<AuthUserData | null>(null);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, userData, setUserData }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
