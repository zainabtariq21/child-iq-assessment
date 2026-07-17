import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Login from './components/Login';
import Quiz from './components/Quiz';
import './App.css';

function App() {
  const [student, setStudent] = useState(null);
  const [phase, setPhase] = useState('login');
  const [final, setFinal] = useState(null);   // auto-score result

  // ---------- confetti on result ----------
  useEffect(() => {
    if (final) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    }
  }, [final]);

  if (phase === 'login') {
    return <Login onLogin={(s) => { setStudent(s); setPhase('quiz'); }} />;
  }

  if (phase === 'quiz') {
    return (
      <Quiz
        student={student}
        onDone={(res) => {
          setFinal(res);
          setPhase('done');
        }}
      />
    );
  }

  // FINAL SCREEN – picture-free, colourful result
  return (
    <div className="app" style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#ffecd2 0%,#fcb69f 100%)' }}>
      <header className="app-header">
        <h1>🎉 Child IQ Adventure</h1>
        <button onClick={() => { setStudent(null); setPhase('login'); setFinal(null); }} style={styles.logout}>
          Logout
        </button>
      </header>

      <main className="container">
        <section className="card table-card">
          {final && (
            <div className="result-card" style={{ textAlign: 'center', padding: '2rem', background: '#ffffffee', borderRadius: 25, boxShadow: '0 10px 25px rgba(0,0,0,.15)' }}>
              <h2 style={{ fontSize: '2rem', color: '#ff6f61' }}>🎉 Great job, {final.name}!</h2>
              <h3 style={{ fontSize: '1.8rem', margin: '1rem 0' }}>Your Score: {final.logical}/10 → {final.growth_level}</h3>

              {/* NEW: topic-matching suggestion */}
              <p style={{ fontSize: '1.2rem', color: '#555', marginTop: '1rem' }}>
                {final.suggestion}
              </p>

              <button onClick={() => window.location.reload()} style={{ marginTop: '1.5rem', padding: '0.8rem 1.5rem', fontSize: '1.2rem', fontWeight: 'bold', color: '#fff', background: 'linear-gradient(135deg,#ff6f61,#ff4a3d)', border: 'none', borderRadius: 15, cursor: 'pointer', boxShadow: '0 4px 10px rgba(255,111,97,.4)' }}>
                Play Again 🚀
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

const styles = {
  logout: {
    marginTop: 8,
    padding: '6px 16px',
    fontSize: '0.9rem',
    color: '#fff',
    background: '#ff6f61',
    border: 'none',
    borderRadius: 12,
    cursor: 'pointer'
  }
};

export default App;