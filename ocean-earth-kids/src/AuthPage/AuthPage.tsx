import "../styles/Login.css";

import { AuthPageAnimals } from "./AuthPageAnimals";
import { LogIn } from "./LogIn";
import { SignUp } from "./SignUp";
import { useAuthentication } from "./HandleAuthentication";

export function AuthPage() {
  const auth = useAuthentication();

  return (
    <>
      {auth.authMode === "log_in" ? <LogIn {...auth} /> : <SignUp {...auth} />}

      <AuthPageAnimals />
    </>
  );
}
