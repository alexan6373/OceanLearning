import { useAuthForm } from './useAuthForm';

import { AuthPageAnimals } from './AuthPageAnimals';
import { LogIn } from './LogIn';
import { SignUp } from './SignUp';

import '../styles/AuthPage.css';

export function AuthPage() {
  const auth = useAuthForm();

  return (
    <>
      {auth.authMode === 'log_in' ? <LogIn {...auth} /> : <SignUp {...auth} />}
      <AuthPageAnimals />
    </>
  );
}
