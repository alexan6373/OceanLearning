import type { AuthProps } from './HandleAuthentication';

export function SignUp({
  setAuthMode,
  email,
  setEmail,
  password,
  setPassword,
  passwordRequirements,
  isPasswordValid,
  signUp,
}: AuthProps) {
  return (
    <div className='auth-page'>
      <h1>Create an account</h1>
      <p>Enter an email and password to make an account.</p>
      <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' required />
      <input
        type='password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Password'
        required
      />
      {passwordRequirements.map((requirement) => (
        <p key={requirement.key} style={{ color: requirement.isValid === true ? 'green' : 'red' }}>
          {requirement.isValid === true ? '✓' : '✗'}
          {requirement.label}
        </p>
      ))}
      <button
        type='submit'
        onClick={() => signUp(email, password)}
        className='signUpButton'
        disabled={!isPasswordValid}
        style={{ backgroundColor: isPasswordValid ? '#A9D6A5' : '#dddddd' }}
      >
        Sign Up
      </button>
      Already have an account?
      <button
        className='logInButton'
        onClick={() => {
          setAuthMode('log_in');
          setEmail('');
          setPassword('');
        }}
      >
        Log In
      </button>
    </div>
  );
}
