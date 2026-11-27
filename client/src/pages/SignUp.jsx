import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const { signup } = useAuth(); const navigate = useNavigate();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try { await signup(name, email, password); navigate('/'); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="auth-page"><section className="form-card"><h1>Create Account</h1><p>New accounts are assigned the regular User role.</p>
    {error && <p className="error-message">{error}</p>}
    <form onSubmit={submit}><label>Full Name</label><input value={name} onChange={e => setName(e.target.value)} required />
      <label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <label>Password (minimum 6 characters)</label><input type="password" minLength="6" value={password} onChange={e => setPassword(e.target.value)} required />
      <button disabled={busy}>{busy ? 'Creating account...' : 'Sign Up'}</button></form>
    <p>Already registered? <Link to="/signin">Sign in</Link></p></section></main>;
}
