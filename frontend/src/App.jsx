import React, { useState } from 'react'
import Hero from './components/Hero'
import Dashboard from './pages/Dashboard'
import { GamificationProvider } from './context/GamificationContext'

function App() {
    const [view, setView] = useState('landing'); // landing, dashboard

    return (
        <GamificationProvider>
            <div className="app-container">
                {view === 'landing' ? (
                    <>
                        <header style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#fff' }}>Wavy</div>
                        </header>
                        <main>
                            <Hero />
                            <div style={{ textAlign: 'center', marginTop: '-2rem', marginBottom: '2rem' }}>
                                <button
                                    onClick={() => setView('dashboard')}
                                    style={{
                                        padding: '1rem 3rem',
                                        borderRadius: '30px',
                                        background: 'linear-gradient(90deg, #ff9a9e, #fecfef)',
                                        color: '#5e3a44',
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem',
                                        boxShadow: '0 4px 15px rgba(255, 154, 158, 0.4)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Start Demo
                                </button>
                            </div>
                        </main>
                    </>
                ) : (
                    <Dashboard />
                )}
            </div>
        </GamificationProvider>
    )
}

export default App
