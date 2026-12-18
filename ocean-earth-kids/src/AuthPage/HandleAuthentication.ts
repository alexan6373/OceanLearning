import "../styles/Login.css";

import { useAuth } from "../components/AuthContext";
import { supabase } from "../components/supabaseClient";
import { useState, useEffect } from "react";

export function useAuthentication() {
  const { setIsLoggedIn, setUserData } = useAuth();
  const [authMode, setAuthMode] = useState("log_in");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const passwordRequirements = [
    { key: 0, label: "A least 8 characters", isValid: password.length >= 8 },
    { key: 1, label: "At least one uppercase letter", isValid: /[A-Z]/.test(password) },
    { key: 2, label: "At least one lowercase letter", isValid: /[a-z]/.test(password) },
    { key: 3, label: "At least one number", isValid: /[0-9]/.test(password) },
    { key: 4, label: "At least one symbol", isValid: /[!@#$%^&*]/.test(password) },
  ];
  const isPasswordValid = passwordRequirements.every((requirement) => requirement.isValid);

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

  async function signUp() {
    const { data, error: signUpError } = await supabase.auth.signUp({ email: email, password: password });

    if (signUpError || !data.user) {
      console.error(signUpError ?? "Sign-up returned no user");
      return;
    }

    const { error: profileCreationError } = await supabase.from("profiles").insert({ user_id: data.user.id, num_fish: 0 });

    if (profileCreationError) {
      console.error(profileCreationError);
      return;
    }

    setUserData({ user: data.user, session: data.session });
    setIsLoggedIn(true);
  }

  async function logIn() {
    const { data, error: logInError } = await supabase.auth.signInWithPassword({ email: email, password: password });

    if (logInError) {
      console.error(logInError);
      return;
    }

    setUserData(data);
    setIsLoggedIn(true);
  }

  return {
    authMode,
    setAuthMode,

    // Log in credentials
    email,
    setEmail,
    password,
    setPassword,

    
    passwordRequirements,
    isPasswordValid,

    // Login and signup functions
    signUp,
    logIn,
  };
}

export type AuthProps = ReturnType<typeof useAuthentication>;
