import React, { useState } from 'react';
import { submitAssessment } from '../api';

export default function AssessmentForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: '', age: '', logical: '', memory: '', verbal: '', spatial: ''
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const { data } = await submitAssessment(form); // ← grab saved row
    onSubmit(data);                                // ← pass up
    setForm({ name: '', age: '', logical: '', memory: '', verbal: '', spatial: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input name="name"  placeholder="😊 Your Name"      value={form.name}     onChange={handleChange} required style={styles.input} />
      <input name="age"   placeholder="🎂 Age"             value={form.age}      onChange={handleChange} required style={styles.input} type="number" />
      <input name="logical" placeholder="🧩 Logical Score" value={form.logical}  onChange={handleChange} required style={styles.input} type="number" />
      <input name="memory"  placeholder="🧠 Memory Score"  value={form.memory}   onChange={handleChange} required style={styles.input} type="number" />
      <input name="verbal"  placeholder="🗣️ Verbal Score" value={form.verbal}   onChange={handleChange} required style={styles.input} type="number" />
      <input name="spatial" placeholder="🌍 Spatial Score"value={form.spatial}  onChange={handleChange} required style={styles.input} type="number" />

      <button type="submit" style={styles.btn}>🎯 Score It!</button>
    </form>
  );
}

/* ----- inline styles ----- */
const styles = {
  form: {
    display: 'grid',
    gap: '1rem',
    maxWidth: '420px',
    margin: '0 auto',
    padding: '1.5rem',
    background: '#ffffffee',
    borderRadius: '20px',
    boxShadow: '0 8px 20px rgba(0,0,0,.1)'
  },
  input: {
    padding: '0.75rem 1rem',
    fontSize: '1rem',
    border: '2px solid #ffb3ba',
    borderRadius: '15px',
    outline: 'none',
    transition: 'border .3s'
  },
  btn: {
    padding: '0.8rem',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#fff',
    background: 'linear-gradient(135deg,#ff6f61,#ff4a3d)',
    border: 'none',
    borderRadius: '15px',
    cursor: 'pointer',
    transition: 'transform .2s',
    boxShadow: '0 4px 10px rgba(255,111,97,.4)'
  }
};
styles.btn[':hover'] = { transform: 'scale(1.05)' };