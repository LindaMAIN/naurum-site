'use client'
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Ici tu peux connecter un service email comme EmailJS ou Formspree
    setSent(true)
  }

  const inputStyle = {
    width: '100%', padding: '12px 16px', border: '1px solid #C8936A',
    borderRadius: 4, fontFamily: 'Georgia', fontSize: 16,
    background: '#FDF6EE', marginBottom: 16,
  }

  return (
    <div style={{ maxWidth: 600, margin: '60px auto', padding: '0 40px' }}>
      <h1 style={{ fontFamily: 'Georgia', fontSize: 40, color: '#6B3A1F', marginBottom: 12 }}>Contact</h1>
      <p style={{ color: '#555', marginBottom: 40 }}>Une question ? Contactez-nous, nous répondons sous 24h.</p>

      {sent ? (
        <div style={{ background: '#F5E6DA', borderRadius: 8, padding: 40, textAlign: 'center' }}>
          <p style={{ fontFamily: 'Georgia', fontSize: 24, color: '#4A2000' }}>Message envoyé !</p>
          <p style={{ marginTop: 12, color: '#555' }}>Nous reviendrons vers vous rapidement.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label style={{ fontSize: 13, letterSpacing: 1, color: '#6B3A1F' }}>NOM</label>
          <input name='nom' value={form.nom} onChange={handleChange}
            placeholder='Votre nom' style={inputStyle} required />

          <label style={{ fontSize: 13, letterSpacing: 1, color: '#6B3A1F' }}>EMAIL</label>
          <input name='email' type='email' value={form.email} onChange={handleChange}
            placeholder='votre@email.com' style={inputStyle} required />

          <label style={{ fontSize: 13, letterSpacing: 1, color: '#6B3A1F' }}>MESSAGE</label>
          <textarea name='message' value={form.message} onChange={handleChange}
            placeholder='Votre message...' rows={6}
            style={{ ...inputStyle, resize: 'vertical' }} required />

          <button type='submit' className='btn-primary'
            style={{ width: '100%', border: 'none', cursor: 'pointer', fontSize: 15 }}>
            ENVOYER LE MESSAGE
          </button>
        </form>
      )}
    </div>
  )
}
