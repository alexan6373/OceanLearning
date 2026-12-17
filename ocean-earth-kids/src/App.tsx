import './styles/App.css';

import { LogInPage } from './pages/LogInPage';
import { Quiz } from './pages/Quiz'
import { useAuth } from './components/AuthContext';
import { Map } from './pages/Map'

import { useState } from 'react';

function NavBar() {
    const [view, setView] = useState('Quiz');

    return (
        <>
            <div hidden={view !== 'Quiz'}>
                <Quiz />
            </div>
            
            {view === 'Map' && (
                <Map />
            )}
            
            <nav className="rock-nav" aria-label="Ocean views">
                {['Quiz', 'Map'].map(name => (
                    <button key={name} type="button" aria-pressed={view === name}
                        onClick={() => setView(name)}>
                        {name}
                    </button>
                ))}
            </nav>
        </>
    );
}

function App() {
    const bubbleCount = Array.from({ length: 80});
    const { isLoggedIn } = useAuth();

    return (
        <main className='ocean-container'>
            <div className='water' />

            <div className='bubbles' >
                {bubbleCount.map((_, index) => (
                    <div
                        key={index} className='bubble'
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
            
            { isLoggedIn ? <NavBar /> : <LogInPage /> }
            
            <footer className='ocean-floor'>
                <div className='sand'></div>
            </footer>
        </main>
    );
}

export default App