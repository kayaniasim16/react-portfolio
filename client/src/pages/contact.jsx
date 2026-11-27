import React, { useState } from 'react';
import { apiRequest } from '../api';

export default function Contact() {
  const [formData, setFormData] = useState({ firstname: '', lastname: '', contactNumber: '', email: '', message: '' });
  const [status, setStatus] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  function handleChange(event) { setFormData({ ...formData, [event.target.name]: event.target.value }); }
  async function handleSubmit(event) {
    event.preventDefault(); setBusy(true); setError(''); setStatus('');
    try {
      await apiRequest('/api/contacts', { method: 'POST', body: JSON.stringify(formData) });
      setStatus('Your message has been saved. Thank you for contacting me!');
      setFormData({ firstname: '', lastname: '', contactNumber: '', email: '', message: '' });
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="contact-page"><h1>Contact Me</h1><p className="contact-intro">If you would like to get in touch, send me a message using the form below.</p>
    <section className="contact-container"><div className="contact-info"><h2>Contact Information</h2><p><strong>Name:</strong> Asim Kayani</p><p>Use the contact form to send me a message.</p></div>
      <div className="contact-form"><h2>Send Me a Message</h2>{status && <p className="success-message">{status}</p>}{error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}><label>First Name:</label><input name="firstname" value={formData.firstname} onChange={handleChange} required />
          <label>Last Name:</label><input name="lastname" value={formData.lastname} onChange={handleChange} required />
          <label>Contact Number:</label><input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
          <label>Email Address:</label><input type="email" name="email" value={formData.email} onChange={handleChange} required />
          <label>Message:</label><textarea name="message" value={formData.message} onChange={handleChange} rows="5" required />
          <button disabled={busy}>{busy ? 'Sending...' : 'Send Message'}</button></form>
      </div></section></main>;
}
