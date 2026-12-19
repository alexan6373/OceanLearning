import { useState } from 'react';

interface SubscribeBoxProps {
  setDisplaySubscribe: React.Dispatch<React.SetStateAction<boolean>>;
}

export function Subscribe({ setDisplaySubscribe }: SubscribeBoxProps) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDisplaySubscribe(false);
  };

  return (
    <div className='subscribe-box'>
      <h1>Subscribe to receive fun emails about the environment and sustainability.</h1>

      <form className='subscribeForm' onSubmit={handleSubscribe}>
        <input type='email' placeholder='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type='submit' className='submit-button'>
          Submit
        </button>
      </form>
    </div>
  );
}
