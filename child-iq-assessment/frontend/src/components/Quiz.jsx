import React, { useEffect, useState } from 'react';
import { fetchQuestions, sendAnswer, sendAutoScore } from '../api';

export default function Quiz({ student, onDone }) {
  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    fetchQuestions().then(r => setQs(r.data.slice(0, 10)));
  }, []);

  if (!qs.length) return <p>Loading questions...</p>;

  const current = qs[idx];

  const handleSubmit = async e => {
    e.preventDefault();
    const { data } = await sendAnswer(student.student_id, {
      question_id: current.id,
      user_answer: ans,
      used_hint: showHint,
    });
    setFeedback(data);
    if (data.correct) setCorrectCount(c => c + 1);

    if (idx + 1 === qs.length) {
      const res = await sendAutoScore({
        student_id: student.student_id,
        name: student.name,
        age: student.age,
        correct: correctCount + (data.correct ? 1 : 0),
      });
      onDone(res.data);
    } else {
      setTimeout(() => {
        setIdx(idx + 1); setAns(''); setShowHint(false); setFeedback(null);
      }, 1200);
    }
  };

  // ---------- fun helpers ----------
const levelEmoji = () => {
  return [
    '⬜',          // 0  square (shapes)
    '🍊',          // 1  oranges (fruits)
    '🌅',          // 2  nature (day/night)
    '🌈',          // 3  colours
    '📅',          // 4  months
    '🚦',          // 5  traffic/travelling
    '🌟',          // 6  poems (twinkle)
    '📏',          // 7  big/small
    '🥕🍎',        // 8  carrot + apple (fruits/veg)
    '➕'           // 9  plus/sum/balls
  ][idx % 10];

};  const levelGradient = () => (idx === qs.length - 1)
    ? 'linear-gradient(135deg,#d4fc79 0%,#96e6a1 100%)'   // last Q
    : 'linear-gradient(135deg,#ffecd2 0%,#fcb69f 100%)';  // normal

  return (
  <div style={{ minHeight: '100vh', background: levelGradient(), display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
    <div style={{
      width: '90%',
      maxWidth: 900,
      height: '50vh',                 // ← half viewport
      minHeight: 600,
      background: '#ffffffee',
      borderRadius: 30,
      padding: '3rem',
      boxShadow: '0 15px 35px rgba(0,0,0,.2)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: '1.5rem'
    }}>

      {/* BIG EMOJI + LARGE TEXT */}
      <div style={{ fontSize: '6rem', textAlign: 'center' }}>{levelEmoji()}</div>
      <h3 style={{ fontSize: '2rem', textAlign: 'center', color: '#333' }}>Question {idx + 1} / {qs.length}</h3>
      <p style={{ fontSize: '1.6rem', fontWeight: 'bold', textAlign: 'center', color: '#333' }}>{current.text}</p>

      {showHint && <div style={{ fontSize: '1.2rem', background: '#fffbe6', borderLeft: '6px solid #fadb14', padding: '12px', borderRadius: 10 }}>💡 Hint: {current.hint}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <input
          value={ans}
          onChange={e => setAns(e.target.value)}
          placeholder="Your answer"
          required
          style={{ padding: '1rem', fontSize: '1.4rem', border: '3px solid #ffb3ba', borderRadius: 20, outline: 'none' }}
        />
        <button type="button" onClick={() => setShowHint(true)} style={{ padding: '0.8rem 1.5rem', fontSize: '1.1rem', color: '#ff6f61', background: 'transparent', border: '2px solid #ffb3ba', borderRadius: 15, cursor: 'pointer' }}>
          {showHint ? 'Hint shown' : 'Need a hint?'}
        </button>
        <button type="submit" style={{ padding: '1rem 2rem', fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', background: 'linear-gradient(135deg,#ff6f61,#ff4a3d)', border: 'none', borderRadius: 20, cursor: 'pointer', boxShadow: '0 6px 15px rgba(255,111,97,.4)' }}>
          🚀 Check!
        </button>
      </form>

      {feedback && (
        <div style={{ fontSize: '1.3rem', fontWeight: 'bold', textAlign: 'center', marginTop: '1rem', color: feedback.correct ? 'green' : 'red' }}>
          {feedback.correct ? '✅ Great job!' : `❌ Oops! Answer: ${feedback.correct_answer}`}
        </div>
      )}
    </div>
  </div>
);
}
