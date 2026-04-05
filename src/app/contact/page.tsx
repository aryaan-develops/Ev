"use client";

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('Message sent successfully!');
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
      } else {
        setStatus('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setStatus('An error occurred. Please try again later.');
    }
  };

  return (
    <main className="container" style={{ paddingTop: '5rem' }}>
      <div className="section-heading" style={{ textAlign: 'center' }}>
        <span className="section-tag">Get in Touch</span>
        <h2 className="section-title">Contact Us</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Have questions about our electric vehicles? Our expert team is here to help you make the transition to electric.
        </p>
      </div>

      <div style={{ 
        maxWidth: "600px", 
        margin: "2rem auto", 
        background: "var(--card-bg)", 
        padding: "3rem", 
        borderRadius: "1.5rem", 
        border: "1px solid var(--card-border)" 
      }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>First Name</label>
              <input 
                type="text" 
                value={formData.firstName}
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                required
                style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '0.5rem', color: '#fff' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Last Name</label>
              <input 
                type="text" 
                value={formData.lastName}
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                required
                style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '0.5rem', color: '#fff' }} 
              />
            </div>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email Address</label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '0.5rem', color: '#fff' }} 
            />
          </div>
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Your Message</label>
            <textarea 
              rows={5} 
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
              style={{ width: '100%', background: 'var(--secondary)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '0.5rem', color: '#fff', resize: 'none' }}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
          {status && <p style={{ marginTop: '1rem', textAlign: 'center', color: status.includes('success') ? 'var(--primary)' : 'tomato' }}>{status}</p>}
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', margin: '4rem 0', textAlign: 'center' }}>
        <div className="product-card">
          <h4 style={{ marginBottom: '0.5rem' }}>Our Office</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>123 Future Lane, Electric City, EV 12345</p>
        </div>
        <div className="product-card">
          <h4 style={{ marginBottom: '0.5rem' }}>Email Us</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>support@evshop.com</p>
        </div>
        <div className="product-card">
          <h4 style={{ marginBottom: '0.5rem' }}>Phone</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>+1 (555) 123-4567</p>
        </div>
      </div>
    </main>
  );
}
