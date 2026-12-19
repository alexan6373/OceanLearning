import type { AuthProps } from './HandleAuthentication';

export function LogIn({ setAuthMode, email, setEmail, password, setPassword, logIn }: AuthProps) {
  return (
    <div className='auth-page'>
      <h1>Welcome to Ocean Learning!</h1>
      <p>Sign in to learn about the ocean and its inhabitants through fun quizzes and activities.</p>
      <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' required />
      <input
        type='password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Password'
        required
      />
      <button type='submit' onClick={() => logIn(email, password)} className='logInButton'>
        Log In
      </button>
      Need to create an account?
      <button
        className='signUpButton'
        onClick={() => {
          setAuthMode('sign_up');
          setEmail('');
          setPassword('');
        }}
      >
        Sign Up
      </button>
    </div>
  );
}
