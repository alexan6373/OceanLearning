import { useState } from 'react';

import { useAuth } from './components/AuthContext';

import { AuthPage } from './AuthPage/AuthPage';
import { AnimalMap } from './Map/Map';
import { Quiz } from './Quiz/Quiz';

import './styles/App.css';

function NavBar() {
  const [view, setView] = useState('Quiz');

  return (
    <>
      {view === 'Map' ? <AnimalMap /> : <Quiz />}
      <nav className='rock-nav' aria-label='Ocean views'>
        {['Quiz', 'Map'].map((name) => (
          <button key={name} type='button' aria-pressed={view === name} onClick={() => setView(name)}>
            {name}
          </button>
        ))}
      </nav>
    </>
  );
}

function App() {
  const bubbleCount = Array.from({ length: 80 });
  const { isLoggedIn } = useAuth();

  return (
    <main className='ocean-container'>
      <div className='water' />

      <div className='bubbles'>
        {bubbleCount.map((_, index) => (
          <div
            key={index}
            className='bubble'
            style={{
              left: `${Math.random() * 100}%`,
              height: `${10 + Math.random() * 20}px`,
              aspectRatio: 1 / 1,
              animationDelay: `${Math.random() * -6}s`,
              animationDuration: `${3 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {isLoggedIn ? <NavBar /> : <AuthPage />}

      <footer className='ocean-floor'>
        <div className='sand'></div>
      </footer>
    </main>
  );
}

export default App;
