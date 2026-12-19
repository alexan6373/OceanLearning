import { useAuthentication } from './HandleAuthentication';

import { AuthPageAnimals } from './AuthPageAnimals';
import { LogIn } from './LogIn';
import { SignUp } from './SignUp';

import '../styles/AuthPage.css';

export function AuthPage() {
  const auth = useAuthentication();

  return (
    <>
      {auth.authMode === 'log_in' ? <LogIn {...auth} /> : <SignUp {...auth} />}
      <AuthPageAnimals />
    </>
  );
}
