import { createContext, useContext, useState, useEffect } from 'react';

import type { Session, User } from '@supabase/supabase-js';
import { supabase } from './SupabaseClient';

interface AuthUserData {
  user: User;
  session: Session | null;
}

interface AuthContextType {
  isLoggedIn: boolean | null;
  userData: AuthUserData | null;
  logout: () => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [userData, setUserData] = useState<AuthUserData | null>(null);

  async function signUp(email: string, password: string) {
    const { data, error: signUpError } = await supabase.auth.signUp({ email: email, password: password });

    if (signUpError || !data.user) {
      console.error(signUpError ?? 'Sign-up returned no user');
      return;
    }

    const { error: profileCreationError } = await supabase
      .from('profiles')
      .insert({ user_id: data.user.id, num_fish: 0 });

    if (profileCreationError) {
      console.error(profileCreationError);
      return;
    }

    if (data.session) {
      setUserData({ user: data.user, session: data.session });
      setIsLoggedIn(true);
    }
  }

  async function logIn(email: string, password: string) {
    const { data, error: logInError } = await supabase.auth.signInWithPassword({ email: email, password: password });

    if (logInError) {
      console.error(logInError);
      return;
    }

    setUserData(data);
    setIsLoggedIn(true);
  }

  const logout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error);
      return;
    }

    setUserData(null);
    setIsLoggedIn(false);
  };

  useEffect(() => {
    const checkData = async () => {
      const { data, error: sessionError } = await supabase.auth.getSession();

      if (sessionError) {
        console.error(sessionError);
        setUserData(null);
        setIsLoggedIn(false);
        return;
      }

      const session = data.session;
      setUserData(session ? { user: session.user, session } : null);
      setIsLoggedIn(Boolean(session));
    };

    checkData();
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, userData, signUp, logIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
