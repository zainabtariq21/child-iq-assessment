import React, { useState } from 'react';
import { loginStudent } from '../api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ student_id: '', name: '', age: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const { data } = await loginStudent(form);
    onLogin(data);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#ffecd2 0%,#fcb69f 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div style={{
        width: '90%',
        maxWidth: 500,
        background: '#ffffffee',
        borderRadius: 30,
        padding: '4rem 3rem',
        boxShadow: '0 15px 35px rgba(0,0,0,.2)',
        textAlign: 'center'
      }}>

        {/* SINGLE BIG EMOJI HEADER */}
        <div style={{ textAlign: 'center', margin: '0 auto 2rem' }}>
  <h1 style={{ fontSize: '2.2rem', color: '#ff6f61', margin: '0 0 0.5rem' }}>Child IQ Adventure</h1>
  <span style={{ fontSize: '1.6rem', color: '#ff6f61', fontWeight: 'bold' }}>Ready for fun? Let's go! 🚀</span>
</div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '2rem' }}>
          <input name="student_id" placeholder="🆔 Student ID" value={form.student_id} onChange={handleChange} required style={{ padding: '1rem', fontSize: '1.4rem', border: '3px solid #ffb3ba', borderRadius: 20, outline: 'none' }} />
          <input name="name" placeholder="😊 Name" value={form.name} onChange={handleChange} required style={{ padding: '1rem', fontSize: '1.4rem', border: '3px solid #ffb3ba', borderRadius: 20, outline: 'none' }} />
          <input name="age" type="number" placeholder="🎂 Age" value={form.age} onChange={handleChange} required style={{ padding: '1rem', fontSize: '1.4rem', border: '3px solid #ffb3ba', borderRadius: 20, outline: 'none' }} />

          <button type="submit" style={{ padding: '1rem 2rem', fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', background: 'linear-gradient(135deg,#ff6f61,#ff4a3d)', border: 'none', borderRadius: 20, cursor: 'pointer', boxShadow: '0 6px 15px rgba(255,111,97,.4)' }}>
            Start Quest 🚀
          </button>
        </form>
      </div>
    </div>
  );
}