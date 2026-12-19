import { useState } from 'react';

import { useAuth } from '../components/AuthContext';

import '../styles/AuthPage.css';

export function useAuthentication() {
  const { signUp, logIn } = useAuth();
  const [authMode, setAuthMode] = useState('log_in');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const passwordRequirements = [
    { key: 0, label: 'A least 8 characters', isValid: password.length >= 8 },
    { key: 1, label: 'At least one uppercase letter', isValid: /[A-Z]/.test(password) },
    { key: 2, label: 'At least one lowercase letter', isValid: /[a-z]/.test(password) },
    { key: 3, label: 'At least one number', isValid: /[0-9]/.test(password) },
    { key: 4, label: 'At least one symbol', isValid: /[!@#$%^&*]/.test(password) },
  ];
  const isPasswordValid = passwordRequirements.every((requirement) => requirement.isValid);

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
